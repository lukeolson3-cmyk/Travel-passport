// Tests the vote function with an in-memory stand-in for Netlify Blobs.
import assert from "node:assert/strict";
import { handle } from "../netlify/functions/votes.mjs";

const mem = () => {
  const m = new Map();
  return {
    async list({ prefix }) { return { blobs: [...m.keys()].filter(k => k.startsWith(prefix)).map(key => ({ key })) }; },
    async set(k, v) { m.set(k, v); },
    async delete(k) { m.delete(k); },
  };
};
const env = { PASSCODE_NAPLES: "Gulf2026" };
const req = (method, { code = "gulf2026", body, trip = "naples" } = {}) =>
  new Request(`https://x.test/api/votes?trip=${trip}`, {
    method, headers: { "x-passcode": code, "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
const run = async (store, ...a) => { const r = await handle(req(...a), store, env); return { s: r.status, j: await r.json() }; };

const s = mem();
assert.equal((await run(s, "GET", { code: "nope" })).s, 401, "wrong passcode refused");
assert.equal((await run(s, "GET", { trip: "phoenix" })).s, 503, "trip without passcode refused");
assert.deepEqual((await run(s, "GET")).j, { votes: {} }, "passcode is case-insensitive");

const A = "aaaaaaaa-1111", B = "bbbbbbbb-2222";
await run(s, "POST", { body: { place: "syren", voter: A, name: "Tony", on: true } });
await run(s, "POST", { body: { place: "syren", voter: B, name: "Margaret", on: true } });
let r = await run(s, "POST", { body: { place: "tap42", voter: A, name: "Tony", on: true } });
assert.equal(r.j.votes.syren.length, 2);
assert.deepEqual(r.j.votes.tap42, [{ voter: A, name: "Tony" }]);

// voting twice does not double count
r = await run(s, "POST", { body: { place: "syren", voter: A, name: "Tony", on: true } });
assert.equal(r.j.votes.syren.length, 2);

// rename keeps one vote with the new name
r = await run(s, "POST", { body: { place: "syren", voter: A, name: "Tony O/ Sr.", on: true } });
assert.deepEqual(r.j.votes.syren.map(v => v.name).sort(), ["Margaret", "Tony O/ Sr."]);

// unvote
r = await run(s, "POST", { body: { place: "syren", voter: B, name: "Margaret", on: false } });
assert.equal(r.j.votes.syren.length, 1);

// bad input
assert.equal((await run(s, "POST", { body: { place: "../x", voter: A, name: "T", on: true } })).s, 400);
assert.equal((await run(s, "POST", { body: { place: "syren", voter: A, name: "  ", on: true } })).s, 400);
assert.equal((await run(s, "PUT")).s, 405);
console.log("votes: all tests passed");
