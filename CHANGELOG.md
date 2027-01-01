# Changelog

## 0.1.0, 2027-01-01
- MCP console artifact only, API server, deck and film artifacts untouched. External pre-paint public/theme.js with saved choice, else system preference, theme toggle on the landing and console headers, WCAG AA text in both themes, zoom re-enabled, 44px targets including the tool switch, overlap-free layout 320 to 2560px.
- CSP public/_headers with external scripts only, script-src 'self' plus the Clerk host, no unsafe-inline. Google Fonts removed, system font stacks, placeholder meta description replaced. Verify the exact Clerk host before deployment.
- No numeric inputs in the console, text inputs keep their length limits, relative times are capped inside 0 to 1,000,000 seconds. No interactive 3D added, a control plane is clearer flat.


All notable changes to Secure Mcp Bridge are documented here.

## [Unreleased]
- Root route now renders the same synthetic DemoConsole as /demo, with no Clerk wait or signed-in auto-redirect on /. /demo is preserved, and signed-out /console redirects to /sign-in instead of /. No private data, demo data remains fictional and simulated only.
- Repository standardisation: documentation, community files, CI and smoke tests.
