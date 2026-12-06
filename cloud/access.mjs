const encoder = new TextEncoder(),
  jwksCache = new Map();
function decodeBase64Url(value) {
  const padded = value
    .replace(/-/g, "+")
    .replace(/_/g, "/")
    .padEnd(Math.ceil(value.length / 4) * 4, "=");
  return Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
}
export async function verifyAccessRequest(request, env, fetchImpl = fetch) {
  const issuer = String(env.ACCESS_ISSUER || "").replace(/\/$/, ""),
    audience = String(env.ACCESS_AUD || "");
  if (!issuer || !audience) return false;
  const token = request.headers.get("cf-access-jwt-assertion");
  if (!token || token.length > 12000) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  let header, claims;
  try {
    header = JSON.parse(new TextDecoder().decode(decodeBase64Url(parts[0])));
    claims = JSON.parse(new TextDecoder().decode(decodeBase64Url(parts[1])));
  } catch {
    return false;
  }
  if (
    !["RS256", "ES256"].includes(header.alg) ||
    typeof header.kid !== "string"
  )
    return false;
  const now = Math.floor(Date.now() / 1000);
  if (
    claims.iss !== issuer ||
    !(Array.isArray(claims.aud)
      ? claims.aud.includes(audience)
      : claims.aud === audience) ||
    !Number.isFinite(claims.exp) ||
    claims.exp <= now ||
    (claims.nbf != null && claims.nbf > now)
  )
    return false;
  let jwks = jwksCache.get(issuer);
  if (!jwks || jwks.expiresAt <= now) {
    try {
      const res = await fetchImpl(issuer + "/cdn-cgi/access/certs", {
        headers: { accept: "application/json" },
      });
      if (!res.ok) return false;
      const body = await res.json();
      if (!Array.isArray(body.keys)) return false;
      jwks = { keys: body.keys, expiresAt: now + 300 };
      jwksCache.set(issuer, jwks);
    } catch {
      return false;
    }
  }
  const jwk = jwks.keys.find((k) => k.kid === header.kid && k.use !== "enc");
  if (!jwk) return false;
  try {
    const alg =
      header.alg === "RS256"
        ? { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }
        : { name: "ECDSA", namedCurve: "P-256" };
    const key = await crypto.subtle.importKey("jwk", jwk, alg, false, [
      "verify",
    ]);
    const verifyAlg =
      header.alg === "RS256"
        ? { name: "RSASSA-PKCS1-v1_5" }
        : { name: "ECDSA", hash: "SHA-256" };
    return await crypto.subtle.verify(
      verifyAlg,
      key,
      decodeBase64Url(parts[2]),
      encoder.encode(parts[0] + "." + parts[1]),
    );
  } catch {
    return false;
  }
}
