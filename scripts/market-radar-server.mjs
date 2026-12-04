import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { normalizeAlpacaBars, validateBars, calculateIndicators } from "../src/market-data/alpaca.mjs";
import { evaluateTechnicalSignal } from "../src/signals/technical-engine.mjs";
import { readRadarHistory, recordRadarSnapshot } from "../src/signals/signal-ledger.mjs";
import { fetchGdeltNews } from "../src/news/gdelt.mjs";
import { fetchSecFilings } from "../src/news/sec-filings.mjs";
import { analyzeNewsWithOllama, applyNewsRiskGate } from "../src/news/ollama.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../prototype");
const DATA_FILE = path.resolve(ROOT, "../data/radar-history.json");
const PORT = Number(process.env.PORT || 8787);
const HOST = "127.0.0.1";
const UNIVERSE = [
  { symbol: "NVDA", name: "NVIDIA", market: "NASDAQ" },
  { symbol: "MSFT", name: "Microsoft", market: "NASDAQ" },
  { symbol: "META", name: "Meta Platforms", market: "NASDAQ" },
  { symbol: "AMZN", name: "Amazon", market: "NASDAQ" },
  { symbol: "CNI", name: "Canadian National Railway", market: "NYSE" }
];
let requestWindow = Date.now();
let requestCount = 0;
let cachedRadar = null;
let cachedEndDate = null;
let scanPromise = null;

async function loadEnv() {
  try {
    const content = await readFile(path.resolve(ROOT, "../.env.local"), "utf8");
    for (const raw of content.split(/\r?\n/)) {
      const line = raw.trim();
      if (!line || line.startsWith("#")) continue;
      const separator = line.indexOf("=");
      if (separator < 1) continue;
      const key = line.slice(0, separator).trim();
      let value = line.slice(separator + 1).trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
      if (/^[A-Z][A-Z0-9_]*$/.test(key) && !process.env[key]) process.env[key] = value;
    }
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

function sendJson(res, status, value) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  res.end(JSON.stringify(value));
}

function marketEndDate() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(now);
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  const today = new Date(Date.UTC(Number(values.year), Number(values.month) - 1, Number(values.day)));
  const weekday = today.getUTCDay();
  const afterClose = Number(values.hour) >= 17;
  let daysBack = afterClose ? 0 : 1;
  if (weekday === 0) daysBack = 2;
  if (weekday === 6) daysBack = 1;
  if (weekday === 1 && !afterClose) daysBack = 3;
  today.setUTCDate(today.getUTCDate() - daysBack);
  return today.toISOString().slice(0, 10);
}

async function fetchBars() {
  const now = Date.now();
  if (now - requestWindow >= 60000) { requestWindow = now; requestCount = 0; }
  if (requestCount >= 10) {
    const error = new Error("Límite local de seguridad: máximo 10 consultas por minuto.");
    error.status = 429;
    throw error;
  }
  const key = process.env.ALPACA_API_KEY;
  const secret = process.env.ALPACA_API_SECRET;
  if (!key || !secret) {
    const error = new Error("Faltan ALPACA_API_KEY y ALPACA_API_SECRET en .env.local. No introduzcas las claves en el navegador.");
    error.status = 503;
    throw error;
  }
  requestCount += 1;
  const end = marketEndDate();
  const start = new Date(Date.parse(end + "T00:00:00Z") - 260 * 86400000).toISOString().slice(0, 10);
  const url = new URL("https://data.alpaca.markets/v2/stocks/bars");
  url.search = new URLSearchParams({
    symbols: UNIVERSE.map(item => item.symbol).join(","),
    timeframe: "1Day", start, end, limit: "1000", adjustment: "split", feed: "iex", sort: "asc"
  }).toString();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  let response;
  try {
    response = await fetch(url, {
      headers: { "APCA-API-KEY-ID": key, "APCA-API-SECRET-KEY": secret, accept: "application/json" },
      signal: controller.signal
    });
  } catch (error) {
    const failure = new Error(error.name === "AbortError" ? "Alpaca no respondió dentro del tiempo límite." : "No se pudo conectar con Alpaca.");
    failure.status = 502;
    throw failure;
  } finally { clearTimeout(timeout); }

  if (!response.ok) {
    const messages = {
      401: "Alpaca rechazó las claves. Comprueba que sean las claves Paper.",
      403: "La cuenta no tiene acceso al feed IEX.",
      429: "Límite temporal alcanzado. Espera antes de volver a consultar."
    };
    const failure = new Error(messages[response.status] || "Alpaca devolvió HTTP " + response.status);
    failure.status = 502;
    throw failure;
  }
  const payload = await response.json();
  if (payload?.next_page_token) {
    const failure = new Error("La respuesta requiere paginación; se detiene para evitar consultas adicionales.");
    failure.status = 502;
    throw failure;
  }
  return { payload, end };
}

async function runRadarScan() {
  const { payload, end } = await fetchBars();
  // One bounded GDELT request per EOD scan; articles and model output stay in memory only.
  const [discoveredNews, primaryFilings] = await Promise.all([fetchGdeltNews(), fetchSecFilings()]);
  // Prioritize official SEC filing metadata, then fill the batch with GDELT headlines.
  const combinedArticles = [...primaryFilings.filings, ...discoveredNews.articles]
    .filter((article, index, all) => all.findIndex(item => item.url === article.url) === index)
    .slice(0, 20);
  const analyzedNews = combinedArticles.length
    ? await analyzeNewsWithOllama({ articles: combinedArticles })
    : { status: discoveredNews.status === "unavailable" && ["unavailable", "skipped"].includes(primaryFilings.status) ? "unavailable" : "no_articles", analyses: [], error: discoveredNews.error || primaryFilings.error || null };
  const snapshots = [];
  const failures = [];
  for (const asset of UNIVERSE) {
    try {
      const bars = normalizeAlpacaBars(payload?.bars?.[asset.symbol] ?? []);
      const quality = validateBars(bars, { minBars: 60, maxAgeDays: 7 });
      if (!quality.valid) throw new Error(quality.issues.join("; "));
      const last = bars.at(-1);
      const indicators = calculateIndicators(bars);
      const technicalSignal = evaluateTechnicalSignal({
        bars, indicators, quality: { status: "valid" }, provider: "Alpaca", feed: "IEX", observedAt: last.date
      });
      const assetNews = analyzedNews.analyses.filter(item => item.symbol === asset.symbol);
      const signal = applyNewsRiskGate(technicalSignal, { status: analyzedNews.status, analyses: assetNews }, asset.symbol);
      const snapshot = {
        symbol: asset.symbol, name: asset.name, market: asset.market, provider: "Alpaca", feed: "IEX",
        currency: "USD", observedAt: last.date, fetchedAt: new Date().toISOString(),
        freshnessDays: Math.max(0, Math.floor((Date.parse(end + "T00:00:00Z") - Date.parse(last.date + "T00:00:00Z")) / 86400000)),
        quality: { status: "valid", issues: [], bars: bars.length }, indicators, signal,
        news: assetNews, newsStatus: analyzedNews.status, bars
      };
      const history = await recordRadarSnapshot(DATA_FILE, snapshot);
      snapshots.push({ ...snapshot, bars: undefined, history: undefined });
    } catch (error) {
      failures.push({ symbol: asset.symbol, name: asset.name, error: error.message });
    }
  }
  const history = await readRadarHistory(DATA_FILE);
  return {
    fetchedAt: new Date().toISOString(), observedAt: snapshots.map(item => item.observedAt).sort().at(-1) ?? end,
    provider: "Alpaca", feed: "IEX (no consolidado)", universe: UNIVERSE.length,
    snapshots, failures, history,
    news: {
      status: analyzedNews.status, articlesDiscovered: combinedArticles.length,
      gdeltArticles: discoveredNews.articles?.length ?? 0, secFilings: primaryFilings.filings.length,
      secStatus: primaryFilings.status, analyses: analyzedNews.analyses.length, model: analyzedNews.model || null,
      attribution: "GDELT Project / SEC EDGAR",
      error: analyzedNews.error || discoveredNews.error || primaryFilings.failures?.join("; ") || null
    }
  };
}

async function getRadar() {
  const end = marketEndDate();
  if (cachedRadar && cachedEndDate === end) return cachedRadar;
  if (scanPromise) return scanPromise;
  scanPromise = runRadarScan().then(result => {
    cachedRadar = result;
    cachedEndDate = end;
    return result;
  }).finally(() => { scanPromise = null; });
  return scanPromise;
}

const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml" };
const server = http.createServer(async (req, res) => {
  const pathname = new URL(req.url, "http://" + HOST).pathname;
  if (req.method !== "GET") return sendJson(res, 405, { error: "Método no permitido" });
  if (pathname === "/api/radar") {
    try { return sendJson(res, 200, await getRadar()); }
    catch (error) { return sendJson(res, error.status || 500, { error: error.message }); }
  }
  if (pathname === "/api/history") {
    try { return sendJson(res, 200, await readRadarHistory(DATA_FILE)); }
    catch (error) { return sendJson(res, 500, { error: error.message }); }
  }
  const requested = pathname === "/" ? "index.html" : decodeURIComponent(pathname).replace(/^\/+/, "");
  const file = path.resolve(ROOT, requested);
  if (!file.startsWith(ROOT + path.sep) && file !== path.join(ROOT, "index.html")) return sendJson(res, 403, { error: "Ruta no permitida" });
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream", "cache-control": "no-store" });
    res.end(body);
  } catch { sendJson(res, 404, { error: "Recurso no encontrado" }); }
});

await loadEnv();
server.listen(PORT, HOST, () => {
  process.stdout.write("Market Radar local: http://" + HOST + ":" + PORT + "\\n");
  process.stdout.write("Radar EOD: 5 acciones USA · una petición Alpaca IEX por sesión · histórico local de señales.\\n");
  getRadar().catch(error => process.stderr.write("Primer escaneo pendiente: " + error.message + "\\n"));
  setInterval(() => getRadar().catch(error => process.stderr.write("Escaneo EOD fallido: " + error.message + "\\n")), 30 * 60 * 1000);
});
