import { Router, type IRouter, type RequestHandler } from "express";
import { clerkClient, getAuth } from "@clerk/express";
import { and, count, desc, eq, gte, isNull } from "drizzle-orm";
import {
  GetMcpConfigResponse,
  GetMcpSummaryResponse,
  ListMcpAuditEventsQueryParams,
  ListMcpAuditEventsResponse,
  ListMcpAccessTokensResponse,
  ListMcpToolsResponse,
  CreateMcpAccessTokenBody,
  CreateMcpAccessTokenResponse,
  RevokeMcpAccessTokenParams,
  RevokeMcpAccessTokenResponse,
  UpdateMcpConfigBody,
  UpdateMcpConfigResponse,
  UpdateMcpToolBody,
  UpdateMcpToolParams,
  UpdateMcpToolResponse,
} from "@workspace/api-zod";
import {
  db,
  mcpAccessTokensTable,
  mcpAuditEventsTable,
  mcpConfigTable,
  mcpToolsTable,
} from "@workspace/db";
import {
  handleMcpHttp,
  issueMcpAccessToken,
  MCP_TOOL_CATALOG,
} from "../lib/mcp";

const router: IRouter = Router();
const consoleAdminEmails = new Set(
  (process.env.MCP_CONSOLE_ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),
);
const consoleAccessCache = new Map<string, { allowed: boolean; expiresAt: number }>();

const requireAuth: RequestHandler = async (req, res, next) => {
  const auth = getAuth(req);
  if (!auth.userId) {
    res.status(401).json({ error: "Sign in is required." });
    return;
  }
  if (!consoleAdminEmails.size) {
    res.status(503).json({ error: "Console admin access has not been configured." });
    return;
  }
  const cached = consoleAccessCache.get(auth.userId);
  if (cached && cached.expiresAt > Date.now()) {
    if (cached.allowed) next();
    else res.status(403).json({ error: "This account is not authorized to administer the MCP console." });
    return;
  }
  try {
    const user = await clerkClient.users.getUser(auth.userId);
    const primaryEmail = user.primaryEmailAddress;
    const allowed =
      primaryEmail?.verification?.status === "verified" &&
      consoleAdminEmails.has(primaryEmail.emailAddress.toLowerCase());
    if (consoleAccessCache.size > 1000) consoleAccessCache.clear();
    consoleAccessCache.set(auth.userId, { allowed, expiresAt: Date.now() + 60_000 });
    if (!allowed) {
      res.status(403).json({ error: "This account is not authorized to administer the MCP console." });
      return;
    }
    next();
  } catch (error) {
    req.log.error({ err: error }, "MCP console access check failed");
    res.status(503).json({ error: "Console authorization could not be checked." });
  }
};

let initialization: Promise<void> | undefined;
function ensureControlPlane(): Promise<void> {
  if (!initialization) {
    initialization = (async () => {
      await db
        .insert(mcpToolsTable)
        .values([...MCP_TOOL_CATALOG])
        .onConflictDoNothing();
      await db
        .insert(mcpConfigTable)
        .values({
          id: 1,
          githubOwner: "modelcontextprotocol",
          githubRepo: "typescript-sdk",
        })
        .onConflictDoNothing();
    })().catch((error) => {
      initialization = undefined;
      throw error;
    });
  }
  return initialization;
}

router.get("/mcp/console/summary", requireAuth, async (req, res): Promise<void> => {
  await ensureControlPlane();
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const [toolCounts] = await db
    .select({ totalTools: count() })
    .from(mcpToolsTable);
  const tools = await db
    .select({ enabled: mcpToolsTable.enabled })
    .from(mcpToolsTable);
  const [auditCounts] = await db
    .select({
      callsToday: count(),
    })
    .from(mcpAuditEventsTable)
    .where(gte(mcpAuditEventsTable.createdAt, today));
  const [blockedCounts] = await db
    .select({ blockedCalls: count() })
    .from(mcpAuditEventsTable)
    .where(
      and(
        eq(mcpAuditEventsTable.status, "blocked"),
        gte(mcpAuditEventsTable.createdAt, today),
      ),
    );
  const [config] = await db
    .select()
    .from(mcpConfigTable)
    .where(eq(mcpConfigTable.id, 1))
    .limit(1);
  const response = GetMcpSummaryResponse.parse({
    totalTools: Number(toolCounts.totalTools),
    enabledTools: tools.filter((tool) => tool.enabled).length,
    callsToday: Number(auditCounts.callsToday),
    blockedCalls: Number(blockedCounts.blockedCalls),
    postgresReady: Boolean(process.env.DATABASE_URL),
    githubReady: Boolean(config?.githubOwner && config?.githubRepo),
  });
  req.log.info({ enabledTools: response.enabledTools }, "MCP summary read");
  res.json(response);
});

router.get("/mcp/tools", requireAuth, async (_req, res): Promise<void> => {
  await ensureControlPlane();
  const tools = await db
    .select({
      id: mcpToolsTable.id,
      name: mcpToolsTable.name,
      description: mcpToolsTable.description,
      source: mcpToolsTable.source,
      enabled: mcpToolsTable.enabled,
      riskLevel: mcpToolsTable.riskLevel,
    })
    .from(mcpToolsTable)
    .orderBy(mcpToolsTable.source, mcpToolsTable.name);
  res.json(ListMcpToolsResponse.parse(tools));
});

router.patch(
  "/mcp/tools/:toolId",
  requireAuth,
  async (req, res): Promise<void> => {
    await ensureControlPlane();
    const params = UpdateMcpToolParams.safeParse(req.params);
    const body = UpdateMcpToolBody.safeParse(req.body);
    if (!params.success || !body.success) {
      res.status(400).json({ error: "Invalid tool configuration." });
      return;
    }
    const [updated] = await db
      .update(mcpToolsTable)
      .set({ enabled: body.data.enabled, updatedAt: new Date() })
      .where(eq(mcpToolsTable.id, params.data.toolId))
      .returning({
        id: mcpToolsTable.id,
        name: mcpToolsTable.name,
        description: mcpToolsTable.description,
        source: mcpToolsTable.source,
        enabled: mcpToolsTable.enabled,
        riskLevel: mcpToolsTable.riskLevel,
      });
    if (!updated) {
      res.status(404).json({ error: "Tool not found." });
      return;
    }
    res.json(UpdateMcpToolResponse.parse(updated));
  },
);

router.get("/mcp/audit", requireAuth, async (req, res): Promise<void> => {
  await ensureControlPlane();
  const parsed = ListMcpAuditEventsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid audit query." });
    return;
  }
  const events = await db
    .select({
      id: mcpAuditEventsTable.id,
      toolId: mcpAuditEventsTable.toolId,
      status: mcpAuditEventsTable.status,
      durationMs: mcpAuditEventsTable.durationMs,
      timestamp: mcpAuditEventsTable.createdAt,
      inputSummary: mcpAuditEventsTable.inputSummary,
      outputSummary: mcpAuditEventsTable.outputSummary,
      correlationId: mcpAuditEventsTable.correlationId,
    })
    .from(mcpAuditEventsTable)
    .orderBy(desc(mcpAuditEventsTable.createdAt))
    .limit(parsed.data.limit);
  res.json(ListMcpAuditEventsResponse.parse(events));
});

router.get("/mcp/config", requireAuth, async (_req, res): Promise<void> => {
  await ensureControlPlane();
  const [config] = await db
    .select({
      githubOwner: mcpConfigTable.githubOwner,
      githubRepo: mcpConfigTable.githubRepo,
    })
    .from(mcpConfigTable)
    .where(eq(mcpConfigTable.id, 1))
    .limit(1);
  const response = GetMcpConfigResponse.parse({
    ...config,
    githubMode: "public_only",
  });
  res.json(response);
});

router.put("/mcp/config", requireAuth, async (req, res): Promise<void> => {
  await ensureControlPlane();
  const parsed = UpdateMcpConfigBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid public GitHub repository scope." });
    return;
  }
  const [config] = await db
    .update(mcpConfigTable)
    .set({
      githubOwner: parsed.data.githubOwner,
      githubRepo: parsed.data.githubRepo,
      updatedAt: new Date(),
    })
    .where(eq(mcpConfigTable.id, 1))
    .returning({
      githubOwner: mcpConfigTable.githubOwner,
      githubRepo: mcpConfigTable.githubRepo,
    });
  res.json(
    UpdateMcpConfigResponse.parse({
      ...config,
      githubMode: "public_only",
    }),
  );
});

router.get("/mcp/access-tokens", requireAuth, async (_req, res): Promise<void> => {
  await ensureControlPlane();
  const tokens = await db
    .select({
      id: mcpAccessTokensTable.id,
      name: mcpAccessTokensTable.name,
      prefix: mcpAccessTokensTable.prefix,
      createdAt: mcpAccessTokensTable.createdAt,
      lastUsedAt: mcpAccessTokensTable.lastUsedAt,
      revokedAt: mcpAccessTokensTable.revokedAt,
    })
    .from(mcpAccessTokensTable)
    .orderBy(desc(mcpAccessTokensTable.createdAt));
  res.json(ListMcpAccessTokensResponse.parse(tokens));
});

router.post("/mcp/access-tokens", requireAuth, async (req, res): Promise<void> => {
  await ensureControlPlane();
  const parsed = CreateMcpAccessTokenBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Token name must be 1–60 characters." });
    return;
  }
  const token = await issueMcpAccessToken(parsed.data.name.trim());
  res.status(201).json(CreateMcpAccessTokenResponse.parse(token));
});

router.delete(
  "/mcp/access-tokens/:id",
  requireAuth,
  async (req, res): Promise<void> => {
    await ensureControlPlane();
    const params = RevokeMcpAccessTokenParams.safeParse(req.params);
    if (!params.success) {
      res.status(400).json({ error: "Invalid access token id." });
      return;
    }
    const [revoked] = await db
      .update(mcpAccessTokensTable)
      .set({ revokedAt: new Date() })
      .where(
        and(
          eq(mcpAccessTokensTable.id, params.data.id),
          isNull(mcpAccessTokensTable.revokedAt),
        ),
      )
      .returning({ id: mcpAccessTokensTable.id });
    if (!revoked) {
      res.status(404).json({ error: "Active token not found." });
      return;
    }
    RevokeMcpAccessTokenResponse.parse(undefined);
    res.sendStatus(204);
  },
);

router.all("/mcp", async (req, res): Promise<void> => {
  await handleMcpHttp(req, res);
});

router.all("/mcp/", async (req, res): Promise<void> => {
  await handleMcpHttp(req, res);
});

export default router;
