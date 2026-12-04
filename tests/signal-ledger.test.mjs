import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { recordRadarSnapshot, readRadarHistory } from "../src/signals/signal-ledger.mjs";

const temp = await mkdtemp(path.join(os.tmpdir(), "market-radar-ledger-"));
const file = path.join(temp, "history.json");
const makeSnapshot = (date, close, high, low, status = "wait") => ({
  symbol: "NVDA", provider: "Alpaca", feed: "IEX", observedAt: date,
  bars: [{ date, close, high, low }],
  signal: status === "buy"
    ? { status, version: "test-v1", observedPrice: close, levels: { maxEntry: close, target: close * 1.1, invalidation: close * 0.9 }, reasons: ["test"] }
    : { status, version: "test-v1", reasons: [] }
});

test("records a BUY once and appends a SELL when target is reached", async () => {
  try {
    await recordRadarSnapshot(file, makeSnapshot("2026-01-02", 100, 101, 99, "buy"));
    let history = await readRadarHistory(file);
    assert.equal(history.events.length, 1);
    assert.equal(history.events[0].side, "BUY");

    await recordRadarSnapshot(file, makeSnapshot("2026-01-05", 111, 112, 109));
    history = await readRadarHistory(file);
    assert.equal(history.events.length, 2);
    assert.equal(history.events[0].side, "SELL");
    assert.equal(history.events[0].reason, "target");
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

test("evaluates forward returns only after observed sessions", async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "market-radar-horizon-"));
  const target = path.join(dir, "history.json");
  try {
    await recordRadarSnapshot(target, makeSnapshot("2026-01-02", 100, 101, 99, "buy"));
    await recordRadarSnapshot(target, makeSnapshot("2026-01-05", 102, 103, 100));
    const history = await readRadarHistory(target);
    assert.equal(history.evaluations.length, 1);
    assert.equal(history.evaluations[0].horizon, 1);
    assert.equal(history.evaluations[0].returnPct, 2);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("closes an active signal with an explicit news-risk reason", async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "market-radar-news-exit-"));
  const target = path.join(dir, "history.json");
  try {
    await recordRadarSnapshot(target, makeSnapshot("2026-01-02", 100, 101, 99, "buy"));
    const riskSnapshot = makeSnapshot("2026-01-05", 98, 99, 95, "avoid");
    riskSnapshot.signal.newsStatus = "risk_block";
    await recordRadarSnapshot(target, riskSnapshot);
    const history = await readRadarHistory(target);
    assert.equal(history.events.at(-1).side, "SELL");
    assert.equal(history.events.at(-1).reason, "news_risk_invalidation");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
