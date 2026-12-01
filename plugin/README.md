# OKstays for Claude

Hotels, apartments, guest houses and hostels in 120+ destinations, ranked by comfort from what guests report in their
reviews: quiet nights, soundproofing, comfy beds, air conditioning that works, clean rooms and good showers. Every
place comes with a link to its OKstays page. Nobody can pay to rank.

This plugin adds:
- **the OKstays MCP server** (`https://okstays.com/api/mcp`): search, compare, places like one you like, city
  overviews and trip plans;
- **the OKstays skill**, which tells Claude when to use them and how to read the scores.

Install in Claude Code: `/plugin install okstays --marketplace okstays/okstays-skill` (Claude Code 2.1.275 or later;
older: `/plugin marketplace add okstays/okstays-skill`, then `/plugin install okstays@okstays`).

No account or key. Try: "Find a quiet hotel in Lisbon under 200 a night", "Which area of Barcelona is best for a light
sleeper?", "Plan hotels for Lisbon 3 nights and Porto 2, we sleep badly with noise".

- Website and setup for other assistants: https://okstays.com/mcp
- Tools in detail: https://github.com/okstays/okstays-mcp/blob/main/TOOLS.md
- Privacy: https://okstays.com/privacy
- Questions: hello@okstays.com

MIT licence.
