const ALLOWED_ORIGIN = "https://syntropy-portfolio.sankalpsmailid.workers.dev";
const ALLOWED_SCOPES = ["web-api", "active-directory", "grey-box"];

const CVES = [
  { id: "CVE-2025-70062", target: "PHPGurukul HMS v4.0", class: "CSRF", status: "published" },
  { id: "CVE-2025-70063", target: "PHPGurukul HMS v4.0", class: "IDOR", status: "published" },
  { id: "CVE-2025-70064", target: "PHPGurukul HMS v4.0", class: "RBAC Privilege Escalation", status: "published" },
  { id: "CVE-2026-26495", target: "PHPGurukul HMS v4.0", class: "SQLi Auth Bypass", status: "mitre-submitted" },
  { id: "CVE-2026-26497", target: "PHPGurukul HMS v4.0", class: "Stored XSS", status: "mitre-submitted" },
  { id: "CVE-2026-26499", target: "SourceCodester Banking v1.0", class: "Cross-Account IDOR", status: "mitre-submitted" },
  { id: "CVE-2026-26500", target: "SourceCodester Banking v1.0", class: "Authenticated SQLi to RCE", status: "mitre-submitted" },
  { id: "CVE-2026-26501", target: "SourceCodester Banking v1.0", class: "Integer Overflow", status: "mitre-submitted" },
  { id: "CVE-2026-26502", target: "SourceCodester Banking v1.0", class: "Race Condition (Double Spend)", status: "mitre-submitted" },
  { id: "CVE-2026-26503", target: "SourceCodester Banking v1.0", class: "Stored XSS", status: "mitre-submitted" }
];

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Handle browser CORS preflight check
    if (request.method === "OPTIONS" && url.pathname.startsWith("/api/")) {
      return jsonResponse({ ok: true }, 204);
    }

    // 1. Public REST API: GET /api/cves
    if (url.pathname === "/api/cves" && request.method === "GET") {
      return jsonResponse({
        operator: "Syntropy Security (PNPT)",
        total: CVES.length,
        cves: CVES
      });
    }

    // 2. BFLA defense demo: DELETE /api/cves (no UI button exists, attacker calls API directly)
    if (url.pathname === "/api/cves" && request.method === "DELETE") {
      return jsonResponse(
        {
          error: "Forbidden",
          lesson: "BFLA defense active: hiding a button in the UI is not authorization. Server rejected unauthenticated DELETE."
        },
        403
      );
    }

    // 3. Server-side validation + Mass Assignment defense: POST /api/scope
    if (url.pathname === "/api/scope" && request.method === "POST") {
      let raw;
      try {
        raw = await request.json();
      } catch {
        return jsonResponse({ error: "Invalid JSON body" }, 400);
      }

      // Strictly whitelist ONLY the two expected fields (blocks Mass Assignment)
      const target = typeof raw.target === "string" ? raw.target.trim() : "";
      const scopeType = typeof raw.scopeType === "string" ? raw.scopeType.trim() : "";

      if (!target || !ALLOWED_SCOPES.includes(scopeType)) {
        return jsonResponse(
          {
            error: "Validation failed",
            required: { target: "non-empty string", scopeType: ALLOWED_SCOPES }
          },
          400
        );
      }

      const ignoredFields = Object.keys(raw).filter((k) => k !== "target" && k !== "scopeType");

      return jsonResponse(
        {
          status: "accepted",
          saved: { target, scopeType },
          massAssignmentBlocked: ignoredFields
        },
        201
      );
    }

    // Everything else falls back to your static Astro site
    return env.ASSETS.fetch(request);
  }
};
