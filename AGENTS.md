# Persistent working preferences

## Browser automation

- Prefer Playwright MCP for website inspection, interaction, responsive checks, and screenshots. Discover the `mcp__playwright__browser_*` tools before assuming the browser connector is unavailable.
- Use a separate Playwright browser session/profile rather than the user's existing browser tabs or native desktop controls. Headed and headless browsers are both acceptable; keep mouse, keyboard, focus, and the user's work undisturbed.
- Use Playwright's browser screenshots, viewport resizing, and page-scoped controls directly. Native desktop takeover is not needed to screenshot a browser. Do not switch to native computer control unless the user explicitly requests or approves it.
- If Playwright MCP is unavailable, prefer an isolated regular Playwright browser as the fallback. Do not interpret a failure of another browser connector as failure of Playwright MCP.
