# Changelog

## 1.0.1 (December 2026)

- Links from the command line now say so (`utm_source=okstays-cli`), so OKstays can tell its visits from the MCP
  server's. They keep `via=mcp`, so bookings still count in the AI agents' channel.

## 1.0.0 (December 2026)

- First release: the `okstays` command (search, hotel, compare, similar, city, cities, filters, plan; `--json`), the
  `okstays` Agent Skill, a Claude Code plugin with the OKstays MCP server, and a Gemini CLI extension.
