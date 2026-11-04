---
name: Clerk React API compatibility
description: Avoid copying Clerk React export paths from older Replit templates without checking the installed package.
---

Clerk React package exports can differ from older template examples. In the installed React client, use `SignedIn` and `SignedOut` rather than `Show`; `publishableKeyFromHost` is exported by `@clerk/shared/keys`, not `@clerk/react/internal`.

**Why:** The documented template import paths did not exist in the installed Clerk React version, causing typecheck failures.

**How to apply:** Verify exports from the installed package declarations before using Clerk snippets, and declare direct dependencies for imported package subpaths.
