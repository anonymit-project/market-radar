const ISSUERS = [
  { symbol: "NVDA", cik: "1045810" },
  { symbol: "MSFT", cik: "789019" },
  { symbol: "META", cik: "1326801" },
  { symbol: "AMZN", cik: "1018724" },
  { symbol: "CNI", cik: "16868" }
];
const ALLOWED_FORMS = new Set(["8-K", "10-Q", "10-K", "6-K", "20-F"]);
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

function extractExcerpt(html) {
  return String(html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 3000);
}

export async function fetchSecFilings({ userAgent = process.env.SEC_USER_AGENT, fetchImpl = fetch, now = new Date(), timeoutMs = 10000 } = {}) {
  if (typeof userAgent !== "string" || userAgent.trim().length < 8 || !/\S+@\S+\.\S+/.test(userAgent)) {
    return { status: "skipped", filings: [], error: "SEC_USER_AGENT no configurado; se omite SEC para cumplir su política de identificación" };
  }
  const cutoff = now.getTime() - MAX_AGE_MS;
  const filings = [];
  const failures = [];
  let requests = 0;
  const pace = async () => { if (requests++ > 0) await new Promise(resolve => setTimeout(resolve, 125)); };
  for (const issuer of ISSUERS) {
    await pace();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let response;
    try {
      response = await fetchImpl("https://data.sec.gov/submissions/CIK" + issuer.cik.padStart(10, "0") + ".json", {
        headers: { "User-Agent": userAgent.trim(), accept: "application/json" },
        signal: controller.signal
      });
    } catch (error) {
      failures.push(issuer.symbol + ": " + (error.name === "AbortError" ? "timeout" : "network error"));
      clearTimeout(timer);
      continue;
    }
    clearTimeout(timer);
    if (!response.ok) {
      failures.push(issuer.symbol + ": HTTP " + response.status);
      continue;
    }
    let payload;
    try { payload = await response.json(); }
    catch { failures.push(issuer.symbol + ": invalid JSON"); continue; }
    const recent = payload?.filings?.recent;
    if (!recent || !Array.isArray(recent.form)) continue;
    let included = 0;
    for (let i = 0; i < recent.form.length && included < 1; i++) {
      const form = recent.form[i];
      const filingDate = recent.filingDate?.[i];
      const accession = recent.accessionNumber?.[i];
      const primaryDocument = recent.primaryDocument?.[i];
      const description = String(recent.primaryDocDescription?.[i] || "").trim();
      if (!ALLOWED_FORMS.has(form) || !filingDate || !/^\d{4}-\d{2}-\d{2}$/.test(filingDate) || !accession || !primaryDocument) continue;
      const date = new Date(filingDate + "T00:00:00Z");
      if (Number.isNaN(date.getTime()) || date.getTime() > now.getTime() || date.getTime() < cutoff) continue;
      const accessionPath = accession.replace(/-/g, "");
      const url = "https://www.sec.gov/Archives/edgar/data/" + Number(issuer.cik) + "/" + accessionPath + "/" + encodeURIComponent(primaryDocument);
      await pace();
      const documentController = new AbortController();
      const documentTimer = setTimeout(() => documentController.abort(), timeoutMs);
      let documentResponse;
      try {
        documentResponse = await fetchImpl(url, {
          headers: { "User-Agent": userAgent.trim(), accept: "text/html,text/plain" },
          signal: documentController.signal
        });
      } catch {
        clearTimeout(documentTimer);
        continue;
      }
      clearTimeout(documentTimer);
      if (!documentResponse.ok) continue;
      let sourceText = "";
      try { sourceText = extractExcerpt(await documentResponse.text()); } catch { continue; }
      if (!sourceText) continue;
      filings.push({
        id: "sec-" + issuer.symbol + "-" + accession,
        title: issuer.symbol + " " + form + ": " + (description || "SEC filing"),
        url, domain: "sec.gov", seenAt: filingDate, filingDate, form, sourceText,
        symbols: [issuer.symbol], primarySourceFor: [issuer.symbol],
        sourceType: "sec_primary_filing", language: "English", sourceCountry: "United States"
      });
      included++;
    }
  }
  return { status: filings.length ? "ready" : failures.length ? "unavailable" : "ready", filings, fetchedAt: now.toISOString(), failures };
}
