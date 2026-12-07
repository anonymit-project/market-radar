import { verifyAccessRequest } from "./access.mjs";
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
export async function handleApi(request, env, deps = {}) {
  const origin = request.headers.get("origin"),
    allowed = env.UI_ORIGIN || "";
  if (request.method === "OPTIONS") {
    if (!origin || origin !== allowed)
      return json({ error: "origin_denied" }, 403);
    return new Response(null, {
      status: 204,
      headers: {
        "access-control-allow-origin": allowed,
        "access-control-allow-credentials": "true",
        "access-control-allow-methods": "GET, OPTIONS",
        "access-control-allow-headers": "content-type, cf-access-jwt-assertion",
        "access-control-max-age": "600",
        vary: "Origin",
      },
    });
  }
  if (
    !(await (deps.verifyAccess || verifyAccessRequest)(
      request,
      env,
      deps.fetch || fetch,
    ))
  )
    return json({ error: "unauthorized" }, 401);
  const url = new URL(request.url);
  if (request.method !== "GET")
    return json({ error: "method_not_allowed" }, 405);
  if (url.pathname === "/api/health")
    return json({
      status: "ok",
      mode: "experimental",
      dependencies: { database: "not_checked" },
    });
  if (url.pathname !== "/api/radar") return json({ error: "not_found" }, 404);
  if (!env.DB) return json({ error: "storage_unavailable" }, 503);
  try {
    const result = await env.DB.prepare(
      `SELECT symbol,observed_at,status,max_entry,target_price,invalidation_price,observed_price,engine_version,quality_status,news_status FROM signals WHERE observed_at=(SELECT MAX(s2.observed_at) FROM signals s2 WHERE s2.symbol=signals.symbol) ORDER BY symbol LIMIT 25`,
    ).all();
    const response = json({
      fetchedAt: new Date().toISOString(),
      experimental: true,
      snapshots: (result.results || []).map((r) => ({
        symbol: r.symbol,
        name: r.symbol,
        market: "USA · IEX",
        observedAt: r.observed_at,
        freshnessDays: null,
        quality: { status: r.quality_status, bars: null },
        indicators: {
          rsi14: "—",
          sma20: null,
          sma50: null,
          atr14: null,
          volatility20AnnualizedPct: "—",
        },
        signal: {
          status: r.status,
          observedPrice: r.observed_price,
          levels:
            r.max_entry == null
              ? null
              : {
                  maxEntry: r.max_entry,
                  target: r.target_price,
                  invalidation: r.invalidation_price,
                },
          reasons: ["Motor técnico experimental; no validado con backtesting."],
          newsStatus: r.news_status,
          version: r.engine_version,
        },
      })),
      history: { active: {}, events: [], evaluations: [] },
    });
    if (origin && allowed && origin === allowed) {
      const h = new Headers(response.headers);
      h.set("access-control-allow-origin", allowed);
      h.set("access-control-allow-credentials", "true");
      h.set("vary", "Origin");
      return new Response(response.body, {
        status: response.status,
        headers: h,
      });
    }
    return response;
  } catch {
    return json({ error: "storage_unavailable" }, 503);
  }
}
