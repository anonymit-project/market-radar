const ASSETS = {
  NVDA: {
    name: "NVIDIA",
    domains: ["investor.nvidia.com", "nvidia.com", "sec.gov"],
  },
  MSFT: {
    name: "Microsoft",
    domains: ["microsoft.com", "news.microsoft.com", "sec.gov"],
  },
  META: {
    name: "Meta Platforms",
    domains: ["investor.fb.com", "about.fb.com", "sec.gov"],
  },
  AMZN: {
    name: "Amazon",
    domains: ["ir.aboutamazon.com", "aboutamazon.com", "sec.gov"],
  },
  CNI: {
    name: "Canadian National Railway",
    domains: ["cn.ca", "investor.cn.ca", "sec.gov"],
  },
};
export async function fetchNewsMetadata(
  symbol,
  fetchImpl = fetch,
  now = new Date(),
) {
  const asset = ASSETS[symbol];
  if (!asset) return [];
  const url = new URL("https://api.gdeltproject.org/api/v2/doc/doc");
  url.search = new URLSearchParams({
    query: '"' + asset.name + '"',
    mode: "ArtList",
    format: "json",
    maxrecords: "5",
    sort: "DateDesc",
    timespan: "7d",
  }).toString();
  const res = await fetchImpl(url, {
    headers: { accept: "application/json" },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) return [];
  let data;
  try {
    data = await res.json();
  } catch {
    return [];
  }
  const cutoff = now.getTime() - 7 * 86400000;
  return (Array.isArray(data.articles) ? data.articles : [])
    .slice(0, 5)
    .flatMap((a) => {
      let u, d;
      try {
        u = new URL(String(a.url));
        d = parseSeenDate(a.seendate);
      } catch {
        return [];
      }
      if (
        !d ||
        d > now ||
        d.getTime() < cutoff ||
        !["https:", "http:"].includes(u.protocol)
      )
        return [];
      const domain = u.hostname.toLowerCase().replace(/^www\./, ""),
        title = String(a.title || "")
          .trim()
          .slice(0, 300);
      if (
        !title ||
        !(
          title.toLowerCase().includes(asset.name.toLowerCase()) ||
          domain === "sec.gov"
        )
      )
        return [];
      return [
        {
          title,
          domain,
          seenAt: d.toISOString(),
          sourceType: asset.domains.includes(domain)
            ? "potential_primary"
            : "secondary_or_unknown",
        },
      ];
    });
}
function parseSeenDate(v) {
  const m = String(v || "").match(
    /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z?$/,
  );
  if (!m) return null;
  const [, y, mo, d, h, mi, s] = m,
    date = new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +s));
  return Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== `${y}-${mo}-${d}`
    ? null
    : date;
}
