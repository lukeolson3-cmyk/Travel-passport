# Working notes (for picking this up later)

- Live site: https://lkotravelpassport.netlify.app (family Naples page: /naples, passcode in Netlify "Keys and secrets" as PASSCODE_NAPLES)
- Netlify is on the free credit plan: every push to `main` is a production deploy (15 of 300 credits/month). Batch edits and publish together.
- Unpublished edits live on the `pending` branch. To publish: merge `pending` into `main` and push `main` (one deploy).
- Data lives in `public/trips.js`. Plans need `date`, `s`/`e` (24h start/end) to show in the week calendar.

## Waiting to publish (on `pending`)
- Remove the cancelled Costa Rica trip (Jan 8–14)
- Naples: MSP Terminal 1 parking added to the plan
