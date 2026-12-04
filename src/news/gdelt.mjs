const DEFAULT_ENDPOINT = "https://api.gdeltproject.org/api/v2/doc/doc";
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

export const NEWS_UNIVERSE = [
  { symbol: "NVDA", name: "NVIDIA", terms: ["NVIDIA", "NVDA"], primaryDomains: ["investor.nvidia.com", "nvidia.com", "sec.gov"] },
  { symbol: "MSFT", name: "Microsoft", terms: ["Microsoft", "MSFT"], primaryDomains: ["microsoft.com", "news.microsoft.com", "sec.gov"] },
  { symbol: "META", name: "Meta Platforms", terms: ["Meta Platforms", "Facebook", "META"], primaryDomains: ["investor.fb.com", "about.fb.com", "sec.gov"] },
  { symbol: "AMZN", name: "Amazon", terms: ["Amazon.com", "Amazon", "AMZN"], primaryDomains: ["ir.aboutamazon.com", "aboutamazon.com", "sec.gov"] },
  { symbol: "CNI", name: "Canadian National Railway", terms: ["Canadian National Railway", "CN Rail", "CNI"], primaryDomains: ["cn.ca", "investor.cn.ca", "sec.gov"] }
];

function parseSeenDate(value) {
  if (typeof value !== "string") return null;
  const match = value.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z?$/);
  if (!match) return null;
  const [, y, mo, d, h, mi, s] = match;
  const date = new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +s));
  if (Number.isNaN(date.getTime()) || date.getUTCFullYear() !== +y || date.getUTCMonth() !== +mo - 1 || date.getUTCDate() !== +d || date.getUTCHours() !== +h || date.getUTCMinutes() !== +mi || date.getUTCSeconds() !== +s) return null;
  return date;
}

function cleanDomain(value) {
  return String(value || "").toLowerCase().replace(/^www\./, "").split("/")[0];
}

function matchesAsset(article, asset) {
  const haystack = (String(article.title || "") + " " + String(article.domain || "")).toLowerCase();
  return asset.terms.some(term => {
    const normalized = term.toLowerCase();
    if (normalized.length <= 4) return new RegExp("(^|[^a-z0-9])" + normalized.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z0-9]|$)", "i").test(haystack);
    return haystack.includes(normalized);
  });
}

export async function fetchGdeltNews({ fetchImpl = fetch, now = new Date(), endpoint = DEFAULT_ENDPOINT, timeoutMs = 12000 } = {}) {
  const terms = [...new Set(NEWS_UNIVERSE.flatMap(asset => asset.terms))];
  const query = "(" + terms.map(term => term.length <= 4 ? term : '"' + term.replace(/"/g, "") + '"').join(" OR ") + ")";
  const url = new URL(endpoint);
  url.search = new URLSearchParams({
    query, mode: "ArtList", format: "json", maxrecords: "50", sort: "DateDesc", timespan: "7d"
  }).toString();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let response;
  try {
    response = await fetchImpl(url, { headers: { accept: "application/json" }, signal: controller.signal });
  } catch (error) {
    return { status: "unavailable", articles: [], error: error.name === "AbortError" ? "GDELT timeout" : "GDELT network error" };
  } finally {
    clearTimeout(timer);
  }
  if (!response.ok) return { status: "unavailable", articles: [], error: "GDELT HTTP " + response.status };
  let payload;
  try { payload = await response.json(); }
  catch { return { status: "unavailable", articles: [], error: "GDELT returned invalid JSON" }; }

  const cutoff = now.getTime() - MAX_AGE_MS;
  const seen = new Set();
  const articles = [];
  for (const raw of Array.isArray(payload.articles) ? payload.articles : []) {
    const title = String(raw.title || "").trim().slice(0, 500);
    const articleUrl = String(raw.url || "").trim();
    const seenAt = parseSeenDate(raw.seendate);
    if (!title || !articleUrl || !seenAt || seenAt.getTime() > now.getTime() || seenAt.getTime() < cutoff) continue;
    let parsed;
    try { parsed = new URL(articleUrl); } catch { continue; }
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") continue;
    const domain = cleanDomain(parsed.hostname);
    const key = articleUrl.toLowerCase().replace(/[?#].*$/, "") || (title.toLowerCase() + domain);
    if (seen.has(key)) continue;
    seen.add(key);
    const related = NEWS_UNIVERSE.filter(asset => matchesAsset({ title, domain }, asset));
    if (!related.length) continue;
    const primarySymbols = related.filter(asset => asset.primaryDomains.includes(domain)).map(asset => asset.symbol);
    articles.push({
      id: "gdelt-" + articles.length, title, url: articleUrl, domain,
      seenAt: seenAt.toISOString(), language: String(raw.language || ""),
      sourceCountry: String(raw.sourcecountry || ""), symbols: related.map(asset => asset.symbol),
      primarySourceFor: primarySymbols, sourceType: primarySymbols.length ? "potential_primary" : "secondary_or_unknown"
    });
    if (articles.length >= 30) break;
  }
  return { status: "ready", articles, fetchedAt: now.toISOString(), attribution: "GDELT Project" };
}
