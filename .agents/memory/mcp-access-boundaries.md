---
name: MCP access boundaries
description: Security choices for the MCP control plane's administrator and external-source access.
---

MCP console administration must stay restricted to verified email addresses explicitly listed in `MCP_CONSOLE_ADMIN_EMAILS`. An unset list denies console administration. The GitHub adapter is public-repository-only; private repository access requires an explicit credentialed integration and authorization.

**Why:** The GitHub connection proposal was dismissed, and a publicly reachable signup flow must not grant anyone control of tools, source scope, or client credentials.

**How to apply:** Keep the admin allowlist fail-closed. Do not add private GitHub access or widen OAuth/token scope without explicit user authorization.
