import test from "node:test";
import assert from "node:assert/strict";
import { handleApi } from "../../cloud/api.mjs";
import { verifyAccessRequest } from "../../cloud/access.mjs";
import { interpretNews } from "../../cloud/adapters/ai.mjs";
import { fetchDailyBars } from "../../cloud/adapters/alpaca.mjs";
import { runScan } from "../../cloud/scan.mjs";
import { saveSignal } from "../../cloud/persistence/ledger.mjs";

const now = new Date("2026-12-06T00:00:00Z");
function barsFor(days = 65) {
  const start = Date.UTC(2026, 9, 1);
  return Array.from({ length: days }, (_, i) => {
    const close = 100 + i * 0.1;
    return {
      t: new Date(start + i * 86400000).toISOString(),
      o: close,
      h: close + 1,
      l: close - 1,
      c: close,
      v: 1000,
    };
  });
}

test("API denies anonymous access before touching D1", async () => {
  let queried = false;
  const response = await handleApi(
    new Request("https://api.example/api/radar"),
    {
      DB: {
        prepare() {
          queried = true;
        },
      },
    },
  );
  assert.equal(response.status, 401);
  assert.equal(queried, false);
});

test("API returns the minimal derived radar contract for an authenticated request", async () => {
  const db = {
    prepare(sql) {
      assert.match(sql, /FROM signals/);
      return {
        async all() {
          return {
            results: [
              {
                symbol: "NVDA",
                observed_at: "2026-12-04",
                status: "wait",
                max_entry: null,
                target_price: null,
                invalidation_price: null,
                observed_price: 123,
                engine_version: "technical-v0.1",
                quality_status: "valid",
                news_status: "ready",
              },
            ],
          };
        },
      };
    },
  };
  const response = await handleApi(
    new Request("https://api.example/api/radar"),
    { DB: db },
    { verifyAccess: async () => true },
  );
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.snapshots[0].signal.status, "wait");
  assert.equal(body.snapshots[0].signal.observedPrice, 123);
  assert.deepEqual(body.history.events, []);
  assert.equal("bars" in body.snapshots[0], false);
});

test("CORS preflight only permits the configured Pages origin", async () => {
  const env = { UI_ORIGIN: "https://radar.pages.dev" };
  assert.equal(
    (
      await handleApi(
        new Request("https://api.example/api/radar", {
          method: "OPTIONS",
          headers: { origin: "https://evil.example" },
        }),
        env,
      )
    ).status,
    403,
  );
  assert.equal(
    (
      await handleApi(
        new Request("https://api.example/api/radar", {
          method: "OPTIONS",
          headers: { origin: env.UI_ORIGIN },
        }),
        env,
      )
    ).status,
    204,
  );
});

test("AI adapter stays disabled without a manually selected model and makes no inference", async () => {
  let called = false;
  const result = await interpretNews(
    [{ title: "Headline", domain: "example.org" }],
    {
      AI: {
        async run() {
          called = true;
        },
      },
    },
  );
  assert.equal(result.status, "not_configured");
  assert.equal(called, false);
});

test("Alpaca adapter requests a bounded historical window and restores ascending order", async () => {
  let requestUrl;
  const bars = await fetchDailyBars(
    "NVDA",
    { ALPACA_KEY_ID: "mock", ALPACA_SECRET_KEY: "mock" },
    async (url) => {
      requestUrl = new URL(url);
      return Response.json({ bars: barsFor(3).reverse() });
    },
    now,
  );
  assert.equal(requestUrl.searchParams.get("feed"), "iex");
  assert.equal(requestUrl.searchParams.get("limit"), "65");
  assert.equal(requestUrl.searchParams.get("sort"), "desc");
  assert.ok(
    requestUrl.searchParams.get("start") < requestUrl.searchParams.get("end"),
  );
  assert.equal(bars.length, 3);
  assert.ok(bars[0].t < bars[2].t);
});

test("vertical slice derives one-symbol data, blocks experimental buys, and persists only its signal", async () => {
  let stored, newsSymbol;
  const result = await runScan(
    "NVDA",
    { DB: {}, AI_MODEL: "unselected" },
    {
      now,
      fetchBars: async (symbol) => {
        assert.equal(symbol, "NVDA");
        return barsFor();
      },
      fetchNews: async (symbol) => {
        newsSymbol = symbol;
        return [
          {
            title: "Mock headline",
            domain: "investor.nvidia.com",
            seenAt: now.toISOString(),
            sourceType: "potential_primary",
          },
        ];
      },
      interpret: async (items) => ({
        status: "ready",
        assessments: [
          {
            domain: items[0].domain,
            eventDate: null,
            sentiment: "positive",
            materiality: "medium",
            confidence: 0.8,
            sourceType: "potential_primary",
          },
        ],
      }),
      save: async (_db, signal, assessments) => {
        stored = { signal, assessments };
      },
    },
  );
  assert.equal(newsSymbol, "NVDA");
  assert.equal(result.signal.status, "wait");
  assert.equal(result.signal.qualityStatus, "valid");
  assert.equal(stored.signal.observedPrice, 106.4);
  assert.equal(stored.assessments.length, 1);
  assert.equal(JSON.stringify(stored).includes('"bars"'), false);
});

test("bad or stale market data becomes ABSTAIN", async () => {
  let stored;
  const old = barsFor().map((bar) => ({
    ...bar,
    t: "2020-01-01T00:00:00.000Z",
  }));
  const result = await runScan(
    "MSFT",
    { DB: {} },
    {
      now,
      fetchBars: async () => old,
      fetchNews: async () => {
        throw new Error("must not run");
      },
      save: async (_db, signal) => {
        stored = signal;
      },
    },
  );
  assert.equal(result.signal.status, "abstain");
  assert.equal(stored.qualityStatus, "invalid");
});

// A local CPU smoke check only: Cloudflare's deployed CPU meter remains the authority.
test("single-symbol deterministic calculation stays below the 10 ms local smoke budget", async () => {
  const { normalizeAlpacaBars, validateBars, calculateIndicators } =
    await import("../../src/market-data/alpaca.mjs");
  const { evaluateTechnicalSignal } =
    await import("../../src/signals/technical-engine.mjs");
  const bars = normalizeAlpacaBars(barsFor());
  const start = performance.now();
  const quality = validateBars(bars, { minBars: 60, maxAgeDays: 100, now });
  const indicators = calculateIndicators(bars);
  evaluateTechnicalSignal({
    bars,
    indicators,
    quality: { status: "valid" },
    observedAt: bars.at(-1).date,
  });
  const elapsed = performance.now() - start;
  assert.ok(quality.valid);
  assert.ok(
    elapsed < 10,
    `local synchronous calculation took ${elapsed.toFixed(2)} ms`,
  );
});

test("market provider failure records ABSTAIN without invoking news or AI", async () => {
  let stored;
  const result = await runScan(
    "META",
    { DB: {} },
    {
      now,
      fetchBars: async () => {
        throw new Error("mock unavailable");
      },
      fetchNews: async () => {
        throw new Error("must not run");
      },
      save: async (_db, signal) => {
        stored = signal;
      },
    },
  );
  assert.equal(result.signal.status, "abstain");
  assert.equal(stored.qualityStatus, "invalid");
  assert.equal(stored.observedPrice, null);
});

test("AI requests one headline with current JSON Schema response format", async () => {
  let calls = 0;
  const result = await interpretNews(
    [
      {
        title: "First",
        domain: "first.example",
        seenAt: now.toISOString(),
        sourceType: "secondary_or_unknown",
      },
      {
        title: "Second",
        domain: "second.example",
        seenAt: now.toISOString(),
        sourceType: "secondary_or_unknown",
      },
    ],
    {
      AI_MODEL: "mock-model",
      AI: {
        async run(_model, input) {
          calls++;
          assert.equal(input.response_format.type, "json_schema");
          assert.ok(
            input.response_format.json_schema.required.includes("confidence"),
          );
          return {
            response: {
              sentiment: "neutral",
              materiality: "low",
              confidence: 0.5,
              eventDate: null,
            },
          };
        },
      },
    },
  );
  assert.equal(calls, 1);
  assert.equal(result.assessments.length, 1);
});

test("Access verification fails closed without issuer/audience and makes no JWKS request", async () => {
  let requested = false;
  const validShapeOnly = new Request("https://api.example/api/radar", {
    headers: { "cf-access-jwt-assertion": "x.y.z" },
  });
  const accepted = await verifyAccessRequest(validShapeOnly, {}, async () => {
    requested = true;
  });
  assert.equal(accepted, false);
  assert.equal(requested, false);
});

test("health reports that D1 is not checked and does not claim database health", async () => {
  let touched = false;
  const response = await handleApi(
    new Request("https://api.example/api/health"),
    {
      DB: {
        prepare() {
          touched = true;
          throw new Error("should not query D1");
        },
      },
    },
    { verifyAccess: async () => true },
  );
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    status: "ok",
    mode: "experimental",
    dependencies: { database: "not_checked" },
  });
  assert.equal(touched, false);
});

test("scheduled scan failures emit only a fixed diagnostic and symbol metadata", async () => {
  const { scheduleScan } = await import("../../cloud/worker.mjs");
  let pending, logged;
  scheduleScan(
    { cron: "15 22 * * 1-5" },
    { DB: {} },
    { waitUntil(promise) { pending = promise; } },
    {
      scan: async () => { throw new Error("secret-bearing provider payload"); },
      log: (...args) => { logged = args; },
    },
  );
  await pending;
  assert.deepEqual(logged, [
    "radar_scan_failed",
    { symbol: "NVDA", cron: "15 22 * * 1-5" },
  ]);
  assert.equal(JSON.stringify(logged).includes("secret-bearing"), false);
});

test("ledger batches the signal and assessments as one atomic D1 operation", async () => {
  const prepared = [];
  let batchCalls = 0;
  const db = {
    prepare(sql) {
      return {
        bind(...values) {
          const statement = { sql, values };
          prepared.push(statement);
          return statement;
        },
      };
    },
    async batch(statements) {
      batchCalls++;
      assert.equal(statements.length, 2);
      throw new Error("mock quota exceeded");
    },
  };
  await assert.rejects(
    saveSignal(
      db,
      {
        id: "NVDA-2026-12-04",
        symbol: "NVDA",
        observedAt: "2026-12-04",
        status: "wait",
        maxEntry: null,
        targetPrice: null,
        invalidationPrice: null,
        observedPrice: 123,
        engineVersion: "technical-v0.1",
        qualityStatus: "valid",
        newsStatus: "ready",
      },
      [
        {
          domain: "investor.example",
          eventDate: null,
          sentiment: "neutral",
          materiality: "low",
          confidence: 0.5,
          sourceType: "potential_primary",
        },
      ],
      "mock-classifier",
    ),
    /mock quota exceeded/,
  );
  assert.equal(batchCalls, 1);
  assert.match(prepared[0].sql, /INSERT INTO signals/);
  assert.match(prepared[1].sql, /INSERT OR IGNORE INTO news_assessments/);
});
