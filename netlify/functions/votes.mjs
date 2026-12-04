// Restaurant votes for group trip pages, saved in Netlify Blobs.
// GET  /api/votes?trip=naples                      -> {votes:{placeId:[{voter,name}]}}
// POST /api/votes?trip=naples {place,voter,name,on} -> same, after adding or removing the vote
// Every request needs the trip passcode in the x-passcode header. Set it in Netlify:
// Site configuration -> Environment variables -> PASSCODE_NAPLES (one per group trip).
import { getStore } from "@netlify/blobs";

const ID = /^[a-z0-9-]{1,40}$/;
const VOTER = /^[A-Za-z0-9-]{8,64}$/;
const json = (status, body) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json", "cache-control": "no-store" }
});

// Keys look like trip/place/voter/name, so one list call returns everything.
const readVotes = async (store, trip) => {
  const { blobs } = await store.list({ prefix: `${trip}/` });
  const votes = {};
  for (const { key } of blobs) {
    const [, place, voter, name] = key.split("/");
    if (!place || !voter) continue;
    (votes[place] ||= []).push({ voter, name: decodeURIComponent(name || "") });
  }
  return votes;
};

export async function handle(req, store, env) {
  const url = new URL(req.url);
  const trip = url.searchParams.get("trip") || "";
  if (!ID.test(trip)) return json(400, { error: "Unknown trip" });
  const expected = env[`PASSCODE_${trip.toUpperCase().replace(/-/g, "_")}`];
  if (!expected) return json(503, { error: "Voting isn't set up for this trip yet" });
  const given = (req.headers.get("x-passcode") || "").trim().toLowerCase();
  if (given !== String(expected).trim().toLowerCase()) return json(401, { error: "Wrong passcode" });

  if (req.method === "GET") return json(200, { votes: await readVotes(store, trip) });
  if (req.method !== "POST") return json(405, { error: "Use GET or POST" });

  let body;
  try { body = await req.json(); } catch { return json(400, { error: "Bad request" }); }
  const place = String(body.place || ""), voter = String(body.voter || "");
  const name = String(body.name || "").trim().replace(/\s+/g, " ").slice(0, 30);
  if (!ID.test(place) || !VOTER.test(voter) || !name) return json(400, { error: "Bad vote" });

  const mine = await store.list({ prefix: `${trip}/${place}/${voter}/` });
  await Promise.all(mine.blobs.map(b => store.delete(b.key)));
  if (body.on) await store.set(`${trip}/${place}/${voter}/${encodeURIComponent(name)}`, String(Date.now()));
  return json(200, { votes: await readVotes(store, trip) });
}

export default async (req) =>
  handle(req, getStore({ name: "votes", consistency: "strong" }), process.env);

export const config = { path: "/api/votes" };
