import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

const HORIZONS = [1, 5, 10, 30, 90];

async function loadState(file) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return { version: 1, events: [], active: {}, observations: {}, evaluations: [] };
    throw error;
  }
}

async function saveState(file, state) {
  await mkdir(path.dirname(file), { recursive: true });
  const temp = file + ".tmp";
  await writeFile(temp, JSON.stringify(state, null, 2) + "\n", { encoding: "utf8", mode: 0o600 });
  await rename(temp, file);
}

function eventId(symbol, side, date, strategyVersion) {
  return [symbol, side, date, strategyVersion].join(":");
}

/**
 * Persists immutable signal events and forward returns only.
 * Raw OHLCV bars are evaluated in memory and are never written to the ledger.
 */
export async function recordRadarSnapshot(file, snapshot) {
  const state = await loadState(file);
  const { symbol, observedAt, signal, bars } = snapshot;
  const last = bars.at(-1);

  // Store derived percentage observations per BUY event, not raw prices or OHLCV.
  for (const event of state.events.filter(item => item.symbol === symbol && item.side === "BUY")) {
    const observations = state.observations[event.id] ?? [];
    if (observations.at(-1)?.date !== observedAt) {
      observations.push({
        date: observedAt,
        returnPct: Number(((last.close / event.referencePrice - 1) * 100).toFixed(2))
      });
    }
    state.observations[event.id] = observations;

    for (const horizon of HORIZONS) {
      const existing = state.evaluations.some(item => item.eventId === event.id && item.horizon === horizon);
      if (!existing && observations.length >= horizon) {
        const observation = observations[horizon - 1];
        state.evaluations.push({
          eventId: event.id, symbol, horizon, evaluatedAt: observation.date,
          returnPct: observation.returnPct
        });
      }
    }
  }

  const active = state.active[symbol];
  if (active && observedAt > active.signalDate) {
    let exit = null;
    // If target and stop are both touched in one daily candle, assume the stop happened first.
    if (last.low <= active.stopPrice) exit = { reason: "stop", price: active.stopPrice };
    else if (last.high >= active.targetPrice) exit = { reason: "target", price: active.targetPrice };
    else if (signal.status === "avoid") exit = { reason: signal.newsStatus === "risk_block" ? "news_risk_invalidation" : "technical_invalidation", price: last.close };
    if (exit) {
      state.events.push({
        id: eventId(symbol, "SELL", observedAt, signal.version), symbol, side: "SELL",
        createdAt: new Date().toISOString(), signalDate: observedAt, referencePrice: last.close,
        limitPrice: exit.price, reason: exit.reason, closesEventId: active.eventId,
        strategyVersion: signal.version, source: snapshot.provider, feed: snapshot.feed
      });
      delete state.active[symbol];
    }
  }

  const soldThisSession = state.events.some(item => item.symbol === symbol && item.side === "SELL" && item.signalDate === observedAt);
  if (!state.active[symbol] && !soldThisSession && signal.status === "buy") {
    const id = eventId(symbol, "BUY", observedAt, signal.version);
    if (!state.events.some(item => item.id === id)) {
      state.events.push({
        id, symbol, side: "BUY", createdAt: new Date().toISOString(), signalDate: observedAt,
        referencePrice: signal.observedPrice, limitPrice: signal.levels.maxEntry,
        targetPrice: signal.levels.target, stopPrice: signal.levels.invalidation,
        strategyVersion: signal.version, source: snapshot.provider, feed: snapshot.feed,
        reasons: signal.reasons
      });
      state.active[symbol] = {
        eventId: id, signalDate: observedAt, referencePrice: signal.observedPrice,
        limitPrice: signal.levels.maxEntry, targetPrice: signal.levels.target, stopPrice: signal.levels.invalidation
      };
      state.observations[id] = [];
    }
  }

  await saveState(file, state);
  return { events: state.events.slice(-200).reverse(), evaluations: state.evaluations, active: state.active };
}

export async function readRadarHistory(file) {
  const state = await loadState(file);
  return { events: state.events.slice(-200).reverse(), evaluations: state.evaluations, active: state.active };
}
