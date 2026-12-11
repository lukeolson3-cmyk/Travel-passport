# Working notes (for picking this up later)

- Live site: https://lkotravelpassport.netlify.app (family Naples page: /naples, passcode in Netlify "Keys and secrets" as PASSCODE_NAPLES)
- Netlify is on the free credit plan: every push to `main` is a production deploy (15 of 300 credits/month). Batch edits and publish together.
- Unpublished edits live on the `pending` branch. To publish: merge `pending` into `main` and push `main` (one deploy).
- Data lives in `public/trips.js`. Plans need `date`, `s`/`e` (24h start/end) to show in the week calendar.

## Waiting to publish (on `pending`)
- Vote counts refresh every 3 minutes instead of 20 seconds (saves credits)
- Group page footer wording matches the slower refresh
- Phoenix trip: Troon North golf, Residence Inn Flagstaff stay, 5 rated restaurants
- Main map animation: routes draw out from MSP, airports pop in, comet flies the next or picked trip, MSP pulse (all off for reduced motion)
