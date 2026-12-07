import { handleApi } from "./api.mjs";
import { runScan, SYMBOLS } from "./scan.mjs";
const CRON_SYMBOLS = new Map([
  ["15 22 * * 1-5", "NVDA"],
  ["18 22 * * 1-5", "MSFT"],
  ["21 22 * * 1-5", "META"],
  ["24 22 * * 1-5", "AMZN"],
  ["27 22 * * 1-5", "CNI"],
]);

export function scheduleScan(event, env, ctx, deps = {}) {
  const symbol = CRON_SYMBOLS.get(event.cron);
  if (!symbol || !SYMBOLS.includes(symbol) || !env.DB) return;
  const scan = deps.scan || runScan;
  const log = deps.log || console.error;
  ctx.waitUntil(
    scan(symbol, env).catch(() => {
      // Keep operational diagnostics useful without logging error payloads.
      log("radar_scan_failed", { symbol, cron: event.cron });
    }),
  );
}

export default {
  async fetch(request, env) {
    return handleApi(request, env);
  },
  async scheduled(event, env, ctx) {
    scheduleScan(event, env, ctx);
  },
};
