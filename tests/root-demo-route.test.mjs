import assert from "node:assert";
import { readFileSync } from "node:fs";

const app = readFileSync("artifacts/mcp-console/src/App.tsx", "utf8");

// Root and /demo must render exactly the same component.
const root = app.match(/<Route path="\/" component=\{(\w+)\} \/>/);
const demo = app.match(/<Route path="\/demo" component=\{(\w+)\} \/>/);
assert.ok(root, "root route exists");
assert.ok(demo, "/demo route exists");
assert.strictEqual(root[1], "DemoConsole", "root renders DemoConsole");
assert.strictEqual(demo[1], root[1], "root and /demo render the same component");

// Root must not wait on Clerk or auto-redirect signed-in users.
assert.ok(!app.includes("HomeRedirect"), "no Clerk-waiting home redirect on root");

// Signed-out /console goes to /sign-in, never back to the public root.
assert.ok(
  app.includes('isSignedIn ? <ConsolePage /> : <Redirect to="/sign-in" />'),
  "protected console redirects signed-out users to /sign-in",
);
assert.ok(!app.includes('<Redirect to="/" />'), "no redirect to root");

// The demo surface stays synthetic only, with no network calls of its own.
const demoConsole = readFileSync(
  "artifacts/mcp-console/src/components/demo-console.tsx",
  "utf8",
);
assert.ok(/fictional|simulated/i.test(demoConsole), "demo data is labelled synthetic");
assert.ok(!/\bfetch\(|XMLHttpRequest|axios/.test(demoConsole), "demo makes no network calls");

console.log("secure-mcp-bridge root demo route tests passed");
