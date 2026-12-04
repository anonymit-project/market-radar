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

test("SEC fetches a bounded primary filing excerpt per issuer", async () => {
  let submissions = 0;
  let documents = 0;
  const result = await fetchSecFilings({
    userAgent, now: new Date("2026-12-04T12:00:00Z"),
    fetchImpl: async (url, options) => {
      assert.equal(options.headers["User-Agent"], userAgent);
      if (url.includes("/submissions/")) {
        submissions++;
        assert.match(url, /data\.sec\.gov\/submissions\/CIK\d{10}\.json$/);
        return new Response(JSON.stringify(payload), { status: 200 });
      }
      documents++;
      assert.match(url, /sec\.gov\/Archives\/edgar\/data/);
      return new Response("<html><body><h1>Quarterly results</h1><p>Revenue increased.</p></body></html>", { status: 200 });
    }
  });
  assert.equal(submissions, 5);
  assert.equal(documents, 5);
  assert.equal(result.status, "ready");
  assert.equal(result.filings.length, 5);
  assert.equal(result.filings[0].sourceType, "sec_primary_filing");
  assert.deepEqual(result.filings[0].primarySourceFor, ["NVDA"]);
  assert.equal(result.filings[0].sourceText.includes("Revenue increased."), true);
  assert.equal("rawHtml" in result.filings[0], false);
});
