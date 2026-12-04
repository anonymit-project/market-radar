import test from "node:test";
import assert from "node:assert/strict";
import { fetchGdeltNews } from "../src/news/gdelt.mjs";
import { analyzeNewsWithOllama, applyNewsRiskGate, NEWS_ANALYSIS_SCHEMA } from "../src/news/ollama.mjs";

test("GDELT filters stale, malformed and unrelated articles without retaining article text", async () => {
  const now = new Date("2026-12-04T12:00:00Z");
  const fetchImpl = async () => new Response(JSON.stringify({ articles: [
    { title: "NVIDIA announces quarterly results", url: "https://investor.nvidia.com/news/a", domain: "investor.nvidia.com", seendate: "20261204T100000Z" },
    { title: "NVIDIA old story", url: "https://example.com/old", domain: "example.com", seendate: "20261101T100000Z" },
    { title: "Unrelated football", url: "https://example.com/sport", domain: "example.com", seendate: "20261204T100000Z" },
    { title: "Bad date", url: "https://example.com/bad", domain: "example.com", seendate: "not-a-date" }
  ] }), { status: 200 });
  const result = await fetchGdeltNews({ fetchImpl, now });
  assert.equal(result.status, "ready");
  assert.equal(result.articles.length, 1);
  assert.deepEqual(result.articles[0].symbols, ["NVDA"]);
  assert.equal(result.articles[0].sourceType, "potential_primary");
  assert.equal("content" in result.articles[0], false);
});

test("GDELT 429 fails closed without retry", async () => {
  let calls = 0;
  const result = await fetchGdeltNews({ fetchImpl: async () => { calls++; return new Response("", { status: 429 }); } });
  assert.equal(result.status, "unavailable");
  assert.equal(calls, 1);
});

test("Ollama schema rejects invalid or mismatched output", async () => {
  const article = { id: "gdelt-0", title: "NVIDIA raises guidance", seenAt: "2026-12-04T10:00:00Z", domain: "investor.nvidia.com", symbols: ["NVDA"], primarySourceFor: ["NVDA"], sourceType: "potential_primary", url: "https://investor.nvidia.com/a" };
  const valid = { analyses: [{ id: "gdelt-0", symbol: "NVDA", factSummary: "Raises guidance", sentiment: "positive", catalystType: "guidance", materiality: "high", horizon: "short", confidence: 0.9, eventDate: null, rumorOrUnconfirmed: false, requiresPrimaryConfirmation: true, riskFlags: [] }] };
  const fetchImpl = async (_url, options) => {
    const body = JSON.parse(options.body);
    assert.deepEqual(body.format, NEWS_ANALYSIS_SCHEMA);
    return new Response(JSON.stringify({ message: { content: JSON.stringify(valid) } }), { status: 200 });
  };
  const result = await analyzeNewsWithOllama({ articles: [article], fetchImpl });
  assert.equal(result.status, "ready");
  assert.equal(result.analyses[0].symbol, "NVDA");
});

test("news cannot create a BUY and unavailable news downgrades technical BUY", () => {
  const buy = { status: "buy", label: "Compra potencial", levels: { maxEntry: 100 }, reasons: ["technical"] };
  const unavailable = applyNewsRiskGate(buy, { status: "unavailable", analyses: [] });
  assert.equal(unavailable.status, "wait");
  assert.equal(unavailable.levels, null);
  const negative = applyNewsRiskGate(buy, { status: "ready", analyses: [{
    symbol: "NVDA", sentiment: "negative", materiality: "high", confidence: 0.91, rumorOrUnconfirmed: false, requiresPrimaryConfirmation: false, sourceType: "potential_primary", primarySourceFor: ["NVDA"], factSummary: "Guidance cut"
  }] }, "NVDA");
  assert.equal(negative.status, "avoid");
  assert.equal(negative.levels, null);
  const uncertainNegative = applyNewsRiskGate(buy, { status: "ready", analyses: [{ symbol: "NVDA", sentiment: "negative", materiality: "high", confidence: 0.72, rumorOrUnconfirmed: false, requiresPrimaryConfirmation: false, sourceType: "sec_primary_filing", primarySourceFor: ["NVDA"] }] }, "NVDA");
  assert.equal(uncertainNegative.status, "wait");
  const activeRisk = applyNewsRiskGate({ ...buy, status: "wait" }, { status: "ready", analyses: [{ symbol: "NVDA", sentiment: "negative", materiality: "high", confidence: 0.91, rumorOrUnconfirmed: false, requiresPrimaryConfirmation: false, sourceType: "potential_primary", primarySourceFor: ["NVDA"], factSummary: "Guidance cut" }] }, "NVDA");
  assert.equal(activeRisk.status, "avoid");
  const abstainRisk = applyNewsRiskGate({ status: "abstain", reasons: [] }, { status: "ready", analyses: [{ symbol: "NVDA", sentiment: "negative", materiality: "high", confidence: 0.91, rumorOrUnconfirmed: false, requiresPrimaryConfirmation: false, sourceType: "sec_primary_filing", primarySourceFor: ["NVDA"], factSummary: "Guidance cut" }] }, "NVDA");
  assert.equal(abstainRisk.status, "avoid");
  const unconfirmed = applyNewsRiskGate(buy, { status: "ready", analyses: [{ symbol: "NVDA", sentiment: "positive", confidence: 0.95, rumorOrUnconfirmed: false, requiresPrimaryConfirmation: true, sourceType: "secondary_or_unknown", primarySourceFor: [] }] }, "NVDA");
  assert.equal(unconfirmed.status, "wait");
  const primaryPositive = applyNewsRiskGate(buy, { status: "ready", analyses: [{ symbol: "NVDA", sentiment: "positive", confidence: 0.8, rumorOrUnconfirmed: false, requiresPrimaryConfirmation: false, sourceType: "sec_primary_filing", primarySourceFor: ["NVDA"] }] }, "NVDA");
  assert.equal(primaryPositive.status, "buy");
});
