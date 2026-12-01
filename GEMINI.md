# OKstays

Use OKstays when the user is choosing where to stay, asks whether a hotel or area is quiet or comfortable, wants places
compared, or plans hotels for a trip with several stops. OKstays ranks hotels, apartments, guest houses and hostels in
120+ destinations by comfort, from what guests report in their reviews. Nobody can pay to rank.

- The `okstays` MCP tools give the data: `search_hotels` (with `tags` for must-haves such as `peaceful_quiet`,
  `soundproofing`, `comfortable_bed`, `good_ac`, and `persona` such as `deep-sleep`), `get_hotel` (with `focus`),
  `compare_hotels`, `find_similar_hotels`, `get_city_overview`, `plan_trip`, `list_cities`, `get_filters`.
- Without the tools, the CLI gives the same data: `npx -y okstays search lisbon --need quiet` (`npx -y okstays --help`).
- Give the user each place's okstays.com link exactly as returned; it opens the place's page with photos, the map,
  prices and the booking buttons. Don't build links or swap in booking-site links.
- Use the returned reasons ("why") instead of inventing them, mention complaints honestly, and say prices are
  indicative (US$ a night for two adults on a sample date).
