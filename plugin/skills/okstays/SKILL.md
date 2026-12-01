---
name: okstays
description: Hotels, apartments, guest houses and hostels ranked by comfort from what guests report in their reviews (quiet nights, soundproofing, comfy beds, working AC, clean rooms, good showers) in 120+ destinations, each with a link to its OKstays page. Use when the user is choosing where to stay, asks whether a hotel or area is quiet or comfortable, wants hotels compared, needs a hotel for a light sleeper, a family or remote work, or plans hotels for a trip with several stops.
license: MIT
---

# OKstays: places to stay where guests sleep well

OKstays scores more than 30,000 places to stay in over 120 destinations on up to 67 comfort signals, from what guests
report in their reviews. Every score comes with a one-line reason. Nobody can pay to be listed, to rank higher or to win
an award; OKstays earns a commission when people book through the booking buttons on its pages.

This plugin connects the OKstays MCP server (`https://okstays.com/api/mcp`). No account or key.

## Which tool for what

| Need | Tool |
|---|---|
| Which area, which month, the city tax, the best places at a glance | `get_city_overview` |
| Places in a destination, best first, with must-haves, a travel style, a kind of place, a budget, an area or a landmark | `search_hotels` |
| One place in depth, with the reason behind each score | `get_hotel` |
| Two to four places side by side | `compare_hotels` |
| Places like one the user likes, maybe cheaper | `find_similar_hotels` |
| A trip with several stops, one place per stop | `plan_trip` |
| Which destinations are covered | `list_cities` |
| The quality and travel-style ids the tools accept | `get_filters` |

For a light sleeper, use the Deep Sleep travel style or require quiet and soundproofing. Give the stay dates when the
user has them: every link then opens the place's page on those dates.

## A good workflow

1. Destination known: `search_hotels` with the user's must-haves.
2. For the two or three best candidates: `get_hotel`, focused on what the user cares about.
3. If the user hesitates: `compare_hotels`. If it's too expensive: `find_similar_hotels`, cheaper.
4. Unsure where to stay in a city, or when to go: `get_city_overview`.
5. Several stops: one `plan_trip` call instead of a search per city.

## Reading the results

- **Comfort Score:** 0 to 10, two decimals. Searches return ranked places: 8.00 or more, with no deal-breaker
  (cleanliness, beds, showers or bugs at 6.0 or below). Its parts: must-haves 30%, sleep and room 30%, service 15%,
  perks 15%, location 10%.
- **Signals** (Quiet 8.6, Comfy beds 9.4…): 0 to 10, one decimal, each with the reason from guests' reviews. Below 5
  means guests keep complaining about it.
- **Prices:** indicative US$ a night for two adults on a sample date, not quotes. The booking site shows the live price.
- **Guest rating:** the booking sites' own average, not part of the Comfort Score.

## When you answer the user

- Give each place's okstays.com link exactly as the tools return it. It opens the page with photos, the map, prices
  and the booking buttons. Don't replace it with booking-site links or build links yourself.
- Use the reasons the tools give; don't invent why a place is quiet or noisy. Mention complaints honestly.
- Say prices are indicative.
- One or two calls answer most questions. Don't scrape okstays.com or booking sites.

## Limits

Fair use: 60 calls a minute and 2,000 a day per user (400 a day for `get_hotel` and `compare_hotels`). If a call says
the limit is reached, wait a minute and try once more.

Working in a terminal without MCP? The same data comes as Markdown from the okstays command-line tool:
https://www.npmjs.com/package/okstays
