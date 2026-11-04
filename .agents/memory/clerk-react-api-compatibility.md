---
name: Clerk React API compatibility
description: Avoid copying Clerk React export paths from older Replit templates without checking the installed package.
---

Clerk React exports are version-specific. The current console uses `useAuth` for route guards; `publishableKeyFromHost` is exported by `@clerk/shared/keys`, not `@clerk/react/internal`.

**Why:** Older Clerk React versions exposed different guard components, and the 5.x package/runtime pairing in this workspace failed during dependency optimization.

**How to apply:** Verify exports and shared-runtime compatibility from the installed package declarations before using Clerk snippets, and declare direct dependencies for imported package subpaths.
