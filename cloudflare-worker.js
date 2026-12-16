export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let path = decodeURIComponent(url.pathname);
    const normalized = path.toLowerCase();

    // Always send common sitemap aliases to the real XML sitemap.
    if (["/sitemap", "/sitemap/", "/sitemap.html", "/sitemap.xml/"].includes(normalized)) {
      const sitemapUrl = new URL(url.toString());
      sitemapUrl.pathname = "/sitemap.xml";
      return new Response(null, {
        status: 301,
        headers: {
          "Location": sitemapUrl.toString(),
          "Cache-Control": "public, max-age=3600"
        }
      });
    }

    const isSitemap = normalized === "/sitemap.xml";
    if (isSitemap) path = "/sitemap.xml";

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
    else if (!/\\.[a-z0-9]+$/i.test(path)) path += ".html";

    const asset = await env.ASSETS.fetch(new Request(url.origin + path, request));
    if (asset.status === 404) {
      if (isSitemap) {
        return new Response("Sitemap XML file was not found.", {
          status: 404,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff"
          }
        });
      }

      const missing = await env.ASSETS.fetch(new Request(url.origin + "/404.html", request));
      return new Response(missing.body, {
        status: 404,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "public, max-age=0, must-revalidate"
        }
      });
    }

    // Ensure the sitemap is delivered as XML, never as an HTML fallback page.
    if (isSitemap) {
      if (request.method !== "HEAD") {
        const sitemapBody = await asset.clone().text();
        const looksLikeXml =
          /^\\s*<\\?xml\\b[\\s\\S]*?\\?>\\s*<urlset\\b[\\s\\S]*<\\/urlset>\\s*$/i.test(sitemapBody);

        if (!looksLikeXml) {
          return new Response("Sitemap endpoint did not return a valid XML sitemap.", {
            status: 502,
            headers: {
              "Content-Type": "text/plain; charset=utf-8",
              "Cache-Control": "no-store",
              "X-Content-Type-Options": "nosniff"
            }
          });
        }
      }

      const sitemapHeaders = new Headers(asset.headers);
      sitemapHeaders.set("Content-Type", "application/xml; charset=utf-8");
      sitemapHeaders.set("X-Content-Type-Options", "nosniff");
      sitemapHeaders.set("Cache-Control", "public, max-age=300, must-revalidate");
      return new Response(asset.body, { status: asset.status, headers: sitemapHeaders });
    }

    // Align legacy .html links with the canonical URL declared by the page.
    // Only same-origin HTML canonicals are redirected; assets and external URLs are untouched.
    if (request.method !== "HEAD" && /\\.html$/i.test(path)) {
      const html = await asset.clone().text();
      const canonicalMatch = html.match(/<link\\b(?=[^>]*\\brel=["']canonical["'])[^>]*\\bhref=["']([^"']+)["'][^>]*>/i);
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
