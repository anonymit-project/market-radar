import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { normalizeAlpacaBars, validateBars, calculateIndicators } from "../src/market-data/alpaca.mjs";
import { evaluateTechnicalSignal } from "../src/signals/technical-engine.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../prototype");
const PORT = Number(process.env.PORT || 8787);
const HOST = "127.0.0.1";
let requestWindow = Date.now();
let requestCount = 0;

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

function marketDate() {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return values.year + "-" + values.month + "-" + values.day;
}

async function getNvdaSnapshot() {
  const now = Date.now();
  if (now - requestWindow >= 60000) {
    requestWindow = now;
    requestCount = 0;
  }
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

  const end = new Date(Date.parse(marketDate() + "T00:00:00Z") - 86400000).toISOString().slice(0, 10);
  const start = new Date(Date.now() - 260 * 86400000).toISOString().slice(0, 10);
  const url = new URL("https://data.alpaca.markets/v2/stocks/NVDA/bars");
  url.search = new URLSearchParams({
    timeframe: "1Day", start, end, limit: "1000", adjustment: "split", feed: "iex", sort: "asc"
  }).toString();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  let response;
  try {
    response = await fetch(url, {
      headers: {
        "APCA-API-KEY-ID": key,
        "APCA-API-SECRET-KEY": secret,
        accept: "application/json"
      },
      signal: controller.signal
    });
  } catch (error) {
    const failure = new Error(error.name === "AbortError" ? "Alpaca no respondió dentro del tiempo límite." : "No se pudo conectar con Alpaca.");
    failure.status = 502;
    throw failure;
  } finally {
    clearTimeout(timeout);
  }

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

  const bars = normalizeAlpacaBars(payload?.bars);
  const quality = validateBars(bars, { minBars: 60, maxAgeDays: 7 });
  if (!quality.valid) {
    const failure = new Error("Datos rechazados por calidad: " + quality.issues.join("; "));
    failure.status = 422;
    throw failure;
  }

  const last = bars.at(-1);
  const indicators = calculateIndicators(bars);
  const signal = evaluateTechnicalSignal({ bars, indicators, quality: { status: "valid" }, provider: "Alpaca", feed: "IEX", observedAt: last.date });
  const ageDays = Math.max(0, Math.floor((Date.parse(end + "T00:00:00Z") - Date.parse(last.date + "T00:00:00Z")) / 86400000));
  return {
    symbol: "NVDA",
    provider: "Alpaca",
    feed: "IEX",
    market: "NASDAQ",
    currency: "USD",
    adjustment: "split",
    observedAt: last.date,
    fetchedAt: new Date().toISOString(),
    freshnessDays: ageDays,
    freshnessLabel: ageDays === 0 ? "Último cierre disponible" : "Cierre de hace " + ageDays + " días naturales",
    quality: { status: "valid", issues: [], bars: bars.length },
    indicators,
    signal,
    bars
  };
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml"
};

const server = http.createServer(async (req, res) => {
  const pathname = new URL(req.url, "http://" + HOST).pathname;
  if (req.method !== "GET") return sendJson(res, 405, { error: "Método no permitido" });
  if (pathname === "/api/nvda") {
    try {
      return sendJson(res, 200, await getNvdaSnapshot());
    } catch (error) {
      return sendJson(res, error.status || 500, { error: error.message });
    }
  }

  const requested = pathname === "/" ? "index.html" : decodeURIComponent(pathname).replace(/^\/+/, "");
  const file = path.resolve(ROOT, requested);
  if (!file.startsWith(ROOT + path.sep) && file !== path.join(ROOT, "index.html")) {
    return sendJson(res, 403, { error: "Ruta no permitida" });
  }
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream", "cache-control": "no-store" });
    res.end(body);
  } catch {
    sendJson(res, 404, { error: "Recurso no encontrado" });
  }
});

await loadEnv();
server.listen(PORT, HOST, () => {
  process.stdout.write("Market Radar local: http://" + HOST + ":" + PORT + "\n");
  process.stdout.write("Feed: Alpaca IEX · una petición al abrir NVDA · sin caché ni almacenamiento persistente.\n");
});
