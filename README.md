# Luke's Travel Passport

Upcoming trips on a real map (dark street map + satellite), with a passcode group page for shared trips (the week at a glance plus last-minute options).

- `public/trips.js`: all trip data. Edit this to add trips, itineraries and restaurants.
- `public/index.html`: the main passport page.
- `public/trip.html`: the group page for a shared trip (served at `/naples`). Shows the week calendar and the trip's `slots` (open times) with `options` for each; open times drop off after their date.
- `netlify/functions/votes.mjs`: checks the trip passcode for the group page (it still holds the old vote store, which the page no longer uses).

## Setup on Netlify
1. Add new site → Import from GitHub → pick this repo. Build settings come from `netlify.toml`.
2. Site configuration → Environment variables → add `PASSCODE_NAPLES` with the passcode for the Naples group.
3. Share `https://<your-site>.netlify.app/naples` and the passcode with the group.

## Sharing another trip
Add a `share:{path:"/name",title:"…",blurb:"…"}` to the trip in `trips.js`, a redirect for the path in `netlify.toml`, and a `PASSCODE_<TRIPID>` environment variable.

Keep each restaurant's `id` the same once people have voted; votes are saved under it.

`npm test` checks the vote function.
