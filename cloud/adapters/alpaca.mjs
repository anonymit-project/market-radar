export async function fetchDailyBars(
  symbol,
  env,
  fetchImpl = fetch,
  now = new Date(),
) {
  if (!env.ALPACA_KEY_ID || !env.ALPACA_SECRET_KEY)
    throw new Error("market_data_not_configured");
  const url = new URL(
    "https://data.alpaca.markets/v2/stocks/" +
      encodeURIComponent(symbol) +
      "/bars",
  );
  const end = now.toISOString().slice(0, 10);
  const start = new Date(now.getTime() - 180 * 86400000)
    .toISOString()
    .slice(0, 10);
  url.search = new URLSearchParams({
    timeframe: "1Day",
    start,
    end,
    limit: "65",
    adjustment: "split",
    feed: "iex",
    sort: "desc",
  }).toString();
  const res = await fetchImpl(url, {
    headers: {
      "APCA-API-KEY-ID": env.ALPACA_KEY_ID,
      "APCA-API-SECRET-KEY": env.ALPACA_SECRET_KEY,
      accept: "application/json",
      signal: AbortSignal.timeout(8000),
    },
  });
  if (!res.ok) throw new Error("market_data_unavailable");
  const data = await res.json();
  if (!Array.isArray(data.bars)) throw new Error("market_data_invalid");
  return data.bars.reverse();
}
