export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let path = decodeURIComponent(url.pathname);
    const normalized = path.toLowerCase();
    const blocked =
      normalized === "/.git" ||
      normalized.startsWith("/.git/") ||
      normalized.startsWith("/supabase/") ||
      normalized.startsWith("/scripts/") ||
      normalized === "/netlify.toml" ||
      normalized === "/setup_membership.md" ||
      normalized === "/reading_and_search_guide.md" ||
      normalized === "/benioku.txt" ||
      normalized === "/app-config.example.js";
    if (blocked) {
      const missing = await env.ASSETS.fetch(new Request(url.origin + "/404.html", request));
      return new Response(missing.body, {
        status: 404,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "public, max-age=0, must-revalidate"
        }
      });
    }
    if (path === "/" || path === "") path = "/index.html";
    else if (path.endsWith("/")) path += "index.html";
    else if (!/\.[a-z0-9]+$/i.test(path)) path += ".html";

    const asset = await env.ASSETS.fetch(new Request(url.origin + path, request));
    if (asset.status === 404) {
      const missing = await env.ASSETS.fetch(new Request(url.origin + "/404.html", request));
      return new Response(missing.body, {
        status: 404,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "public, max-age=0, must-revalidate"
        }
      });
    }

    // Align legacy .html links with the canonical URL declared by the page.
    // Only same-origin HTML canonicals are redirected; assets and external URLs are untouched.
    if (request.method !== "HEAD" && /\.html$/i.test(path)) {
      const html = await asset.clone().text();
      const canonicalMatch = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\bhref=["']([^"']+)["'][^>]*>/i);
      if (canonicalMatch) {
        const canonicalUrl = new URL(canonicalMatch[1], url.origin);
        if (canonicalUrl.origin === url.origin && canonicalUrl.pathname !== url.pathname) {
          if (!canonicalUrl.search && url.search) canonicalUrl.search = url.search;
          return Response.redirect(canonicalUrl.toString(), 301);
        }
      }
    }

    const headers = new Headers(asset.headers);
    headers.set("Cache-Control", "public, max-age=0, must-revalidate");
    return new Response(asset.body, { status: asset.status, headers });
  }
};
