# Working notes (for picking this up later)

- Live site: https://lkotravelpassport.netlify.app (family Naples page: /naples, passcode in Netlify "Keys and secrets" as PASSCODE_NAPLES)
- Netlify is on the free credit plan: every push to `main` is a production deploy (15 of 300 credits/month). Batch edits and publish together.
- Unpublished edits live on the `pending` branch. To publish: merge `pending` into `main` and push `main` (one deploy).
- Data lives in `public/trips.js`. Plans need `date`, `s`/`e` (24h start/end) to show in the week calendar.

## Waiting to publish (on `pending`)
- Dec 19: Amsterdam & Madeira trip gets KLM 1579 AMS → LIS (Fri Jan 8, 8:30–10:30 AM), Lisbon added to airports and map route; upcoming trips can now set their own `segs` (index.html).
- Dec 19: Amsterdam & Madeira trip gets easyJet 7621 LIS → FNC (Sun Jan 10, 7:00–8:50 AM); Funchal added to airports and map route.
- Dec 19: Amsterdam & Madeira trip gets Transavia 6636 FNC → AMS (Thu Jan 14, 10:20 AM–3:30 PM) and its map route.
