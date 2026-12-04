import test from "node:test";
import assert from "node:assert/strict";
import { fetchSecFilings } from "../src/news/sec-filings.mjs";

const userAgent = "MarketRadar local research contact: owner@example.com";
const payload = {
  filings: { recent: {
    form: ["8-K", "S-8"],
    filingDate: ["2026-12-03", "2026-12-03"],
    accessionNumber: ["0001045810-26-000001", "0001045810-26-000002"],
    primaryDocument: ["form8-k.htm", "s8.htm"],
    primaryDocDescription: ["Quarterly results", "Registration statement"]
  } }
};

test("SEC skips safely without an identifying User-Agent", async () => {
  let calls = 0;
  const result = await fetchSecFilings({ userAgent: "", fetchImpl: async () => { calls++; } });
  assert.equal(result.status, "skipped");
  assert.equal(calls, 0);
});

test("SEC returns recent material filings as primary metadata only", async () => {
  let calls = 0;
  const result = await fetchSecFilings({
    userAgent, now: new Date("2026-12-04T12:00:00Z"),
    fetchImpl: async (url, options) => {
      calls++;
      assert.match(url, /data\.sec\.gov\/submissions\/CIK\d{10}\.json$/);
      assert.equal(options.headers["User-Agent"], userAgent);
      return new Response(JSON.stringify(payload), { status: 200 });
    }
  });
  assert.equal(calls, 10);
  assert.equal(result.status, "ready");
  assert.equal(result.filings.length, 5);
  assert.equal(result.filings[0].sourceType, "sec_primary_filing");
  assert.deepEqual(result.filings[0].primarySourceFor, ["NVDA"]);
  assert.match(result.filings[0].url, /sec\.gov\/Archives\/edgar\/data/);
  assert.equal(result.filings[0].sourceText.includes("Revenue increased."), true);
});
