import {
  calculateIndicators,
  normalizeAlpacaBars,
  validateBars,
} from "../src/market-data/alpaca.mjs";
import { evaluateTechnicalSignal } from "../src/signals/technical-engine.mjs";
import { fetchDailyBars } from "./adapters/alpaca.mjs";
import { interpretNews } from "./adapters/ai.mjs";
import { fetchNewsMetadata } from "./adapters/news.mjs";
import { saveSignal } from "./persistence/ledger.mjs";

export const SYMBOLS = ["NVDA", "MSFT", "META", "AMZN", "CNI"];

function abstention(symbol, observedAt, observedPrice = null) {
  return {
    id: `${symbol}-${observedAt}`,
    symbol,
    observedAt,
    status: "abstain",
    observedPrice,
    maxEntry: null,
    targetPrice: null,
    invalidationPrice: null,
    engineVersion: "technical-v0.1",
    qualityStatus: "invalid",
    newsStatus: "unavailable",
  };
}

export async function runScan(symbol, env, deps = {}) {
  if (!SYMBOLS.includes(symbol)) throw new Error("unsupported_symbol");
  const fetchImpl = deps.fetch || fetch;
  const now = deps.now || new Date();
  const runDate = now.toISOString().slice(0, 10);

  let bars;
  try {
    const raw = await (deps.fetchBars || fetchDailyBars)(
      symbol,
      env,
      fetchImpl,
      now,
    );
    bars = normalizeAlpacaBars(raw);
  } catch {
    const signal = abstention(symbol, runDate);
    await (deps.save || saveSignal)(env.DB, signal);
    return { signal, quality: "invalid", newsStatus: "unavailable" };
  }

  const quality = validateBars(bars, { minBars: 60, maxAgeDays: 7, now });
  const last = bars.at(-1);
  const observedAt = last?.date || runDate;
  const observedPrice = Number.isFinite(last?.close) ? last.close : null;
  const technical = quality.valid
    ? evaluateTechnicalSignal({
        bars,
        indicators: calculateIndicators(bars),
        quality: { status: "valid" },
        observedAt,
      })
    : null;

  let news = { status: "unavailable", assessments: [] };
  if (quality.valid) {
    try {
      const items = await (deps.fetchNews || fetchNewsMetadata)(
        symbol,
        fetchImpl,
        now,
      );
      news = await (deps.interpret || interpretNews)(items, env);
    } catch {
      news = { status: "unavailable", assessments: [] };
    }
  }

  // Until event evidence policy is validated, only emit WAIT or ABSTAIN.
  const signal = {
    id: `${symbol}-${observedAt}`,
    symbol,
    observedAt,
    status: quality.valid ? "wait" : "abstain",
    observedPrice,
    maxEntry: null,
    targetPrice: null,
    invalidationPrice: null,
    engineVersion: technical?.version || "technical-v0.1",
    qualityStatus: quality.valid ? "valid" : "invalid",
    newsStatus: news.status,
  };
  await (deps.save || saveSignal)(
    env.DB,
    signal,
    news.assessments,
    env.AI_MODEL || "unselected",
  );
  return { signal, quality: signal.qualityStatus, newsStatus: news.status };
}
