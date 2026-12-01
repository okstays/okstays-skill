# OKstays for agents: places to stay where guests sleep well

Hotels, apartments, guest houses and hostels in 120+ destinations, ranked by comfort from what guests report in their
reviews: quiet nights, soundproofing, comfy beds, working AC, clean rooms, good showers. One short command for you or
your AI agent, with a link to each place's OKstays page. No account, no API key, nothing to install.

```bash
npx okstays search barcelona --need quiet --need comfy-beds --max-price 200
```

This repository holds:
- **`okstays`, a command-line tool** (Node.js 18+, no dependencies) on npm;
- **the `okstays` Agent Skill** (`skills/okstays/SKILL.md`) for agents that run commands: Claude Code, OpenClaw,
  Codex, Hermes and others;
- **a Claude Code plugin** (the skill plus the [OKstays MCP server](https://github.com/okstays/okstays-mcp)) and a
  **Gemini CLI extension**.

Both talk to the same public, read-only server as the MCP connector: `https://okstays.com/api/mcp`.

## Example

`npx okstays search barcelona --need quiet --need comfy-beds --max-price 200 --limit 2` (real output, 1 Dec 2026):

```markdown
# Hotels in Barcelona, Spain
Ranked by OKstays Comfort Score · 11 matches · page 1 of 5

1. **Arcelon Hotel** (hotel) · Comfort Score 8.64 · US$194 a night · Sant Andreu
   guest rating 8.8 from 1,976 reviews · away from the tourist crowds · id 8734144
   + Quiet 8.3: The area is calm and residential, and most guests find it peaceful.
   + Recently renovated 9.0: The hotel is newly renovated, with facilities and bathrooms that look brand new.
   + Good AC 8.8: The air conditioning works well, keeping rooms comfortable.
   + Spacious rooms 8.8: Rooms are spacious enough for most guests, and they feel comfortable to stay in.
   City tax: €16.80 a night for 2 adults, paid at the hotel.
   https://okstays.com/hotel/8734144/arcelon-hotel?utm_source=okstays-mcp&utm_medium=referral&via=mcp

2. **Hotel Ronda Lesseps** (hotel) · Comfort Score 8.45 · US$190 a night · Gràcia
   guest rating 8.8 from 2,319 reviews · away from the tourist crowds · id 91566
   + Quiet 8.3: Rooms are quiet even on a busy street when windows are closed.
   + Public transport 8.8: Lesseps metro station on line L3 and a bus stop are close by, and guests value the easy connections.
   + Outdoor space 8.8: The terrace and garden cafe are beautiful, and guests praise them.
   + Friendly staff 9.2: Staff are friendly, helpful and welcoming, and many guests praise them for their local dining advice.
   City tax: €16.80 a night for 2 adults, paid at the hotel.
   https://okstays.com/hotel/91566/hotel-ronda-lesseps?utm_source=okstays-mcp&utm_medium=referral&via=mcp

Based on guest reviews on booking and review sites, checked November 2026.
More: okstays search barcelona --need quiet --need comfy-beds --max-price 200 --limit 2 --page 2
All of them on OKstays: https://okstays.com/best-hotels-in-barcelona?utm_source=okstays-mcp&utm_medium=referral&via=mcp
Hotel pages link to Booking.com, and for many hotels also to Trip.com, Agoda, Expedia and Hotels.com (affiliate links: OKstays earns a commission at no extra cost to you). Rankings are never paid for. Prices are indicative.
```

`npx okstays plan "Lisbon 3, Porto 2" --style deep-sleep --start 2027-05-10 --alternatives 0`:

```markdown
# Lisbon → Porto: 5 nights
2027-05-10 to 2027-05-15

## 1. Lisbon, Portugal (2027-05-10 to 2027-05-13, 3 nights)
- **Hotel Principe Avila** (hotel) · Comfort Score 8.93 · US$131 a night · Lisbon City Centre
   the pick · guest rating 9.3 from 3,356 reviews · travel style score 8.86 · mixed · id 9650857
   + Soundproof 9.0: Good sound insulation keeps rooms quiet, even though the street outside is busy.
   + Quiet 8.6: The neighbourhood is quiet and peaceful, and guests find it a calm place to stay.
   + Good AC 8.8: Guests praise the air conditioning, which helps rooms stay comfortable.
   + Spacious rooms 8.8: Triple rooms and bathrooms are roomy and comfortable for families and groups.
   City tax: €8 a night for 2 adults.
   https://okstays.com/hotel/9650857/hotel-principe-avila?utm_source=okstays-mcp&utm_medium=referral&via=mcp&checkin=2027-05-10&checkout=2027-05-13&adults=2
Weather then: highs 23°C, lows 15°C, 3 rainy days
More for this stop: https://okstays.com/best-hotels-in-lisbon-for-deep-sleep?utm_source=okstays-mcp&utm_medium=referral&via=mcp&checkin=2027-05-10&checkout=2027-05-13&adults=2

(… the Porto stop …)

Indicative total for the stays: US$1,089
```

## Commands

| Command | What it gives |
|---|---|
| `okstays search <destination>` | Places ranked by Comfort Score, 10 a page; `--need quiet,comfy-beds` (must score 8+), `--style deep-sleep`, `--kind hotels\|apartments\|guest-houses\|hostels\|any`, `--max-price 200`, `--min-score 8.5`, `--area Alfama`, `--near 41.40,2.17 --radius 1`, `--sort best\|cheapest\|priciest\|value\|nearest`, `--name "pestana"`, `--limit`, `--page` |
| `okstays hotel <id>` | One place in depth: the score's parts, must-haves, strengths and complaints with their reasons, city tax, link; `--focus quiet,wifi`, `--full` |
| `okstays compare <id> <id> [...]` | Two to four places side by side, where they differ most, and a verdict (best comfort, cheapest, best value) |
| `okstays similar <id>` | Places in the same destination that score most like it; `--cheaper`, `--max-price`, `--limit` |
| `okstays city <destination>` | Places scored, the best areas and who they suit, when to go, travel styles, city tax |
| `okstays plan "Lisbon 3, Porto 2"` | Hotels for a trip with up to 8 stops; `--start`, `--style`, `--kind`, `--need`, `--max-price`, `--adults`, `--alternatives 0-3`; an area in brackets: `"Lisbon (Alfama) 3"` |
| `okstays cities [--country japan]` | The destinations covered |
| `okstays filters` | Every comfort filter (for `--need`) and travel style (for `--style`) |

Add `--checkin 2027-05-10 --checkout 2027-05-13 --adults 2` to `search`, `hotel`, `compare`, `similar` or `city` and
every link opens the place's page on that stay. `--json` prints the server's answer as JSON. `okstays --help` lists
everything.

Exit codes: 0 done, 1 wrong usage, 2 not covered or bad input, 3 rate limit, 4 network or server problem.

## Use it from an agent

- **Claude Code:** `/plugin marketplace add okstays/okstays-skill`, then `/plugin install okstays@okstays`. The plugin
  lives in `plugin/`: the OKstays MCP server plus a skill that uses its tools. Or copy `skills/okstays` (the CLI version)
  into `~/.claude/skills/`.
- **Claude (web and desktop):** use the OKstays connector from [Claude's directory](https://claude.ai/directory/connectors/okstays);
  the skill is for agents that run commands on your machine.
- **OpenClaw, Hermes and other Agent Skills hosts:** copy the `skills/okstays` folder into the agent's skills folder.
- **Codex:** paste [`snippets/AGENTS.md`](snippets/AGENTS.md) into `~/.codex/AGENTS.md` or your project's `AGENTS.md`.
- **Gemini CLI:** `gemini extensions install https://github.com/okstays/okstays-skill`.
- **Any other agent:** tell it to run `npx -y okstays --help`.

## What the numbers mean

- **Comfort Score:** 0 to 10, from what guests report. Its parts: must-haves (clean, comfy beds, a good shower, no bugs,
  a safe area) 30%, sleep and room 30%, service 15%, perks 15%, location 10%. Rankings only hold places at 8.00 or more
  with no deal-breaker, and a high score from few reviews counts for less until more guests confirm it.
- **Signals** (Quiet 8.6, Comfy beds 9.4…): each with the reason from guests' reviews. `+` strengths, `-` complaints;
  below 5 means guests keep complaining about it.
- **Prices:** indicative US$ a night for two adults on a sample date, not quotes.
- **Guest rating:** the booking sites' own average, not part of the Comfort Score.

## Data, privacy and limits

- Every place comes with its okstays.com page (photos, map, prices). OKstays earns a commission when people book
  through the booking buttons on its pages; this never affects the rankings, and nobody can pay to rank.
- Fair use: 60 calls a minute and 2,000 a day per user (400 a day for `hotel` and `compare`). Each call is logged (the
  tool, the search parameters, the client's user agent and a hashed caller id) for 30 days, for limits and abuse
  prevention: https://okstays.com/privacy
- Terms: https://okstays.com/terms · Support: hello@okstays.com

## Development

`node test/smoke.mjs` runs every command once against the live server (about ten calls) and prints PASS or FAIL.

The code and documentation are MIT-licensed ([LICENSE](LICENSE)); the OKstays name and logo are not.
