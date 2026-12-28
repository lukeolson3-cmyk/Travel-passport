# Working notes (for picking this up later)

- Live site: https://lkotravelpassport.netlify.app
- Netlify is on the free credit plan: every push to `main` is a production deploy (15 of 300 credits/month). Batch edits and publish together.
- Unpublished edits live on the `pending` branch. To publish: merge `pending` into `main` and push `main` (one deploy).
- Data lives in `public/trips.js`. Plans need `date`, `s`/`e` (24h start/end) to show in the week calendar.

## Waiting to publish (on `pending`)
- Amsterdam & Madeira: trip heading now ends Fri Jan 15 (last publish Dec 28)
- 2025 trips, a "2025" view, a "2025 vs 2026" overlay, and a small square on the map for every overnight stay (2025 and 2026). Airbnb and Vrbo pins are town level on purpose.
