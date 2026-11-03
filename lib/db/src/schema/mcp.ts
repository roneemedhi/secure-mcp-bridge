import {
  boolean,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const mcpToolsTable = pgTable("mcp_tools", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  source: text("source").notNull(),
  riskLevel: text("risk_level").notNull(),
  enabled: boolean("enabled").notNull().default(true),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const mcpAuditEventsTable = pgTable("mcp_audit_events", {
  id: uuid("id").primaryKey().defaultRandom(),
  toolId: text("tool_id").notNull(),
  status: text("status").notNull(),
  durationMs: integer("duration_ms"),
  inputSummary: text("input_summary").notNull(),
  outputSummary: text("output_summary").notNull(),
  correlationId: text("correlation_id").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const mcpConfigTable = pgTable("mcp_config", {
  id: integer("id").primaryKey(),
  githubOwner: text("github_owner").notNull(),
  githubRepo: text("github_repo").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const mcpAccessTokensTable = pgTable("mcp_access_tokens", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  tokenHash: text("token_hash").notNull().unique(),
  prefix: text("prefix").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  lastUsedAt: timestamp("last_used_at", { withTimezone: true }),
  revokedAt: timestamp("revoked_at", { withTimezone: true }),
});
