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
 * Stores signal events separately from subsequent observations/evaluations.
 * It persists derived signal metadata only, never raw provider bars or credentials.
 */
export async function recordRadarSnapshot(file, snapshot) {
  const state = await loadState(file);
  const { symbol, observedAt, signal, bars } = snapshot;
  const last = bars.at(-1);
  const point = { date: observedAt, close: last.close, high: last.high, low: last.low };
  const observations = state.observations[symbol] ?? [];
  if (observations.at(-1)?.date !== observedAt) observations.push(point);
  state.observations[symbol] = observations;

  // Evaluate every historical BUY independently, even after its active setup has closed.
  for (const event of state.events.filter(item => item.symbol === symbol && item.side === "BUY")) {
    const sinceEntry = observations.filter(item => item.date > event.signalDate);
    for (const horizon of HORIZONS) {
      const existing = state.evaluations.some(item => item.eventId === event.id && item.horizon === horizon);
      if (!existing && sinceEntry.length >= horizon) {
        const close = sinceEntry[horizon - 1].close;
        state.evaluations.push({
          eventId: event.id, symbol, horizon, evaluatedAt: sinceEntry[horizon - 1].date,
          referencePrice: event.referencePrice, observedPrice: close,
          returnPct: Number(((close / event.referencePrice - 1) * 100).toFixed(2))
        });
      }
    }
  }

  const active = state.active[symbol];
  if (active) {
    const latest = observations.filter(item => item.date > active.signalDate).at(-1);
    if (latest) {
      let exit = null;
      // If both target and stop occur in one daily candle, assume the stop happened first.
      if (latest.low <= active.stopPrice) exit = { reason: "stop", price: active.stopPrice };
      else if (latest.high >= active.targetPrice) exit = { reason: "target", price: active.targetPrice };
      else if (signal.status === "avoid") exit = { reason: "technical_invalidation", price: latest.close };
      if (exit) {
        state.events.push({
          id: eventId(symbol, "SELL", observedAt, signal.version), symbol, side: "SELL",
          createdAt: new Date().toISOString(), signalDate: observedAt, referencePrice: latest.close,
          limitPrice: exit.price, reason: exit.reason, closesEventId: active.eventId,
          strategyVersion: signal.version, source: snapshot.provider, feed: snapshot.feed
        });
        delete state.active[symbol];
      }
    }
  }

  if (!state.active[symbol] && signal.status === "buy" && !state.events.some(item => item.symbol === symbol && item.side === "SELL" && item.signalDate === observedAt)) {
    const id = eventId(symbol, "BUY", observedAt, signal.version);
    if (!state.events.some(item => item.id === id)) {
      const event = {
        id, symbol, side: "BUY", createdAt: new Date().toISOString(), signalDate: observedAt,
        referencePrice: signal.observedPrice, limitPrice: signal.levels.maxEntry,
        targetPrice: signal.levels.target, stopPrice: signal.levels.invalidation,
        strategyVersion: signal.version, source: snapshot.provider, feed: snapshot.feed,
        reasons: signal.reasons
      };
      state.events.push(event);
      state.active[symbol] = {
        eventId: id, signalDate: observedAt, referencePrice: signal.observedPrice, limitPrice: signal.levels.maxEntry,
        targetPrice: signal.levels.target, stopPrice: signal.levels.invalidation
      };
    }
  }

  await saveState(file, state);
  return { events: state.events.slice(-200).reverse(), evaluations: state.evaluations, active: state.active };
}

export async function readRadarHistory(file) {
  const state = await loadState(file);
  return { events: state.events.slice(-200).reverse(), evaluations: state.evaluations, active: state.active };
}
