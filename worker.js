const SAFE_SLUG_RE = /^[a-z0-9-]+$/i;
const DEFAULT_ORIGIN = 'https://rajasthanvacancy.online';
const PRODUCTION_HOST = 'rajasthanvacancy.online';
const ADS_TXT_LINE = 'google.com, pub-3176571184961509, DIRECT, f08c47fec0942fa0\n';

const VALID_CANONICAL_CATEGORIES = new Set([
  'news',
  'yojana',
  'scholarship',
]);

const LEGACY_REDIRECT_CATEGORIES = new Set([
  'latest-update',
  'jobs',
  'result',
  'admit-card',
  'answer-key',
  'syllabus',
  'admission',
]);

const TRACKING_PARAMS = [
  'fbclid',
  'gclid',
  'dclid',
  'msclkid',
  'mc_cid',
  'mc_eid',
  'ref',
  'm',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
];

const XML_OR_ROBOTS_PATHS = new Set([
  '/robots.txt',
  '/sitemap.xml',
  '/sitemap_index.xml',
  '/post-sitemap.xml',
  '/news-sitemap.xml',
  '/rss.xml',
]);

function injectNoindex(html) {
  return html
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      '<meta name="robots" content="noindex, nofollow" />'
    )
    .replace(
      /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/i,
      '<meta name="googlebot" content="noindex, nofollow" />'
    )
    .replace(
      /<meta\s+name="bingbot"\s+content="[^"]*"\s*\/?>/i,
      '<meta name="bingbot" content="noindex, nofollow" />'
    );
}

function injectNoindexFollow(html) {
  return html
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      '<meta name="robots" content="noindex, follow" />'
    )
    .replace(
      /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/i,
      '<meta name="googlebot" content="noindex, follow" />'
    )
    .replace(
      /<meta\s+name="bingbot"\s+content="[^"]*"\s*\/?>/i,
      '<meta name="bingbot" content="noindex, follow" />'
    );
}

async function fetchAsset(env, origin, pathWithQuery) {
  return env.ASSETS.fetch(new Request(`${origin}${pathWithQuery}`, { method: 'GET' }));
}

async function render404(env, url) {
  const res = await fetchAsset(env, url.origin, '/404.html');
  const headers = new Headers({
    'Content-Type': 'text/html; charset=utf-8',
    'X-Robots-Tag': 'noindex, nofollow',
    'Cache-Control': 'no-cache',
  });
  if (res.ok) {
    return new Response(await res.text(), { status: 404, headers });
  }
  return new Response(
    '<!doctype html><html><head><meta name="robots" content="noindex, nofollow"><title>404 Not Found</title></head><body><h1>404 – Page Not Found</h1><p><a href="/">Back to Home</a></p></body></html>',
    { status: 404, headers }
  );
}

const INDEXNOW_KEY_PATH = '/8f4c2a9e7b1d4f60a3c5e9b2d7f148a0.txt';

function escapeAttr(val) {
  return val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function rewriteCanonical(html, canonicalUrl) {
  return html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`
  );
}

function setCanonicalHeader(headers, canonicalUrl, isMirrorHost) {
  if (!isMirrorHost) {
    headers.set('Link', `<${canonicalUrl}>; rel="canonical"`);
  }
}

function applyHostRobots(html, headers, isMirrorHost) {
  if (!isMirrorHost) {
    return html;
  }
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  return injectNoindex(html);
}

/**
 * @param {Request} request
 * @param {{ ASSETS: { fetch: (input: Request | string) => Promise<Response> } }} env
 * @returns {Promise<Response>}
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isReadMethod = request.method === 'GET' || request.method === 'HEAD';
    const rawHost = url.hostname.toLowerCase();
    const isMirrorHost = rawHost !== PRODUCTION_HOST && rawHost !== 'localhost' && rawHost !== '127.0.0.1';

    // 1. Canonicalize www. and http:// -> https://rajasthanvacancy.online with HTTP 301
    if (isReadMethod) {
      if (rawHost === `www.${PRODUCTION_HOST}` || (rawHost === PRODUCTION_HOST && url.protocol === 'http:')) {
        return Response.redirect(`${DEFAULT_ORIGIN}${url.pathname}${url.search}`, 301);
      }
    }

    const redirectOrigin = rawHost === PRODUCTION_HOST ? DEFAULT_ORIGIN : url.origin;

    // 2. Block direct crawling of internal SSR fragments or /404.html
    if (url.pathname.startsWith('/_ssr/') || url.pathname === '/404.html') {
      return render404(env, url);
    }

    // 3. Handle GET/HEAD redirects & URL normalization
    if (isReadMethod) {
      // Collapse duplicate slashes in path
      if (url.pathname.includes('//')) {
        const collapsed = url.pathname.replace(/\/{2,}/g, '/');
        return Response.redirect(`${redirectOrigin}${collapsed}${url.search}`, 301);
      }

      // /index.html -> /
      if (url.pathname === '/index.html') {
        return Response.redirect(`${redirectOrigin}/${url.search}`, 301);
      }

      // /<slug>/index.html -> /<slug>/
      const subIndexMatch = url.pathname.match(/^\/([a-z0-9-]+)\/index\.html$/i);
      if (subIndexMatch) {
        return Response.redirect(`${redirectOrigin}/${subIndexMatch[1].toLowerCase()}/`, 301);
      }

      // /ads.txt/ -> /ads.txt
      if (url.pathname === '/ads.txt/') {
        return Response.redirect(`${redirectOrigin}/ads.txt`, 301);
      }

      // Legacy ?vacancy=slug, ?page=slug, and merged ?category=yojana|news|all
      if (url.pathname === '/') {
        const vacancy = url.searchParams.get('vacancy')?.trim();
        if (vacancy && SAFE_SLUG_RE.test(vacancy)) {
          return Response.redirect(`${redirectOrigin}/${encodeURIComponent(vacancy.toLowerCase())}/`, 301);
        }
        const page = url.searchParams.get('page')?.trim();
        if (page && SAFE_SLUG_RE.test(page)) {
          return Response.redirect(`${redirectOrigin}/${encodeURIComponent(page.toLowerCase())}/`, 301);
        }

        const catParam = url.searchParams.get('category')?.trim().toLowerCase();
        if (catParam === 'latest-update') {
          return Response.redirect(`${redirectOrigin}/?category=news`, 301);
        }
        if (
          catParam === 'all' ||
          (catParam && LEGACY_REDIRECT_CATEGORIES.has(catParam)) ||
          (url.searchParams.has('category') && !catParam)
        ) {
          return Response.redirect(`${redirectOrigin}/`, 301);
        }
      }

      // Strip tracking query parameters cleanly via 301
      let strippedTracking = false;
      const cleanParams = new URLSearchParams(url.searchParams);
      for (const param of TRACKING_PARAMS) {
        if (cleanParams.has(param)) {
          cleanParams.delete(param);
          strippedTracking = true;
        }
      }
      if (strippedTracking) {
        const nextSearch = cleanParams.toString();
        return Response.redirect(
          `${redirectOrigin}${url.pathname}${nextSearch ? `?${nextSearch}` : ''}`,
          301
        );
      }
    }

    // 4. Serve /ads.txt and IndexNow key reliably with text/plain headers
    if (url.pathname === '/ads.txt') {
      const assetRes = await env.ASSETS.fetch(request);
      const body = assetRes.ok ? await assetRes.text() : ADS_TXT_LINE;
      return new Response(body.trim() ? body : ADS_TXT_LINE, {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': isMirrorHost ? 'noindex, nofollow' : 'all',
          'Cache-Control': 'public, max-age=3600',
          'Access-Control-Allow-Origin': '*',
        },
      });
    }

    if (url.pathname === INDEXNOW_KEY_PATH) {
      return new Response('8f4c2a9e7b1d4f60a3c5e9b2d7f148a0\n', {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=86400',
        },
      });
    }

    // 5. Serve sitemaps, RSS, and robots.txt preserving canonical https://rajasthanvacancy.online URLs
    if (XML_OR_ROBOTS_PATHS.has(url.pathname)) {
      const res = await env.ASSETS.fetch(request);
      if (!res.ok) return res;
      const headers = new Headers(res.headers);
      if (url.pathname.endsWith('.xml')) {
        headers.set('Content-Type', 'application/xml; charset=utf-8');
        headers.set('X-Robots-Tag', isMirrorHost ? 'noindex, nofollow' : 'all');
      } else {
        headers.set('Content-Type', 'text/plain; charset=utf-8');
      }
      return new Response(await res.text(), { status: 200, headers });
    }

    // 6. Homepage & category / filter query handling
    if (url.pathname === '/') {
      const category = url.searchParams.get('category')?.trim().toLowerCase();
      const hasOnlyCategoryParam =
        Boolean(category) &&
        Array.from(url.searchParams.keys()).every((k) => k === 'category');

      if (category && VALID_CANONICAL_CATEGORIES.has(category) && hasOnlyCategoryParam) {
        const catRes = await fetchAsset(env, url.origin, `/_ssr/category-${category}.html`);
        if (catRes.ok) {
          const canonicalUrl = `${DEFAULT_ORIGIN}/?category=${encodeURIComponent(category)}`;
          const headers = new Headers(catRes.headers);
          headers.set('Content-Type', 'text/html; charset=utf-8');
          headers.set('X-Robots-Tag', 'index, follow, max-image-preview:large');
          setCanonicalHeader(headers, canonicalUrl, isMirrorHost);
          const html = applyHostRobots(await catRes.text(), headers, isMirrorHost);
          return new Response(html, { status: 200, headers });
        }
      }

      const homeRes = await fetchAsset(env, url.origin, '/index.html');
      if (!homeRes.ok) return render404(env, url);

      let html = await homeRes.text();
      const headers = new Headers(homeRes.headers);
      headers.set('Content-Type', 'text/html; charset=utf-8');

      // Prevent search/tag/unknown query URLs from causing duplicate canonical or mixed noindex signals
      const hasQuery = Array.from(url.searchParams.keys()).length > 0;
      if (hasQuery) {
        const selfQueryUrl = `${DEFAULT_ORIGIN}/${url.search}`;
        html = rewriteCanonical(injectNoindexFollow(html), selfQueryUrl);
        headers.set('X-Robots-Tag', 'noindex, follow');
      } else {
        headers.set('X-Robots-Tag', 'index, follow, max-image-preview:large');
        setCanonicalHeader(headers, `${DEFAULT_ORIGIN}/`, isMirrorHost);
      }

      html = applyHostRobots(html, headers, isMirrorHost);
      return new Response(html, { status: 200, headers });
    }

    // 7. Clean post/policy routes (enforce lowercase, trailing slash 301, strip query params, true 404)
    const hasExtension = /\.[a-z0-9]+$/i.test(url.pathname);
    if (!hasExtension) {
      const rawSlug = url.pathname.replace(/^\/+|\/+$/g, '');
      const slug = rawSlug.toLowerCase();
      if (SAFE_SLUG_RE.test(slug)) {
        const pageRes = await fetchAsset(env, url.origin, `/${slug}/index.html`);
        if (!pageRes.ok) {
          return render404(env, url);
        }

        // Normalize missing trailing slash, uppercase characters, or stray query params with 301
        if (isReadMethod && (url.pathname !== `/${slug}/` || url.search !== '')) {
          return Response.redirect(`${redirectOrigin}/${slug}/`, 301);
        }

        const canonicalUrl = `${DEFAULT_ORIGIN}/${slug}/`;
        const headers = new Headers(pageRes.headers);
        headers.set('Content-Type', 'text/html; charset=utf-8');
        headers.set('X-Robots-Tag', 'index, follow, max-image-preview:large');
        setCanonicalHeader(headers, canonicalUrl, isMirrorHost);
        const html = applyHostRobots(await pageRes.text(), headers, isMirrorHost);
        return new Response(html, { status: 200, headers });
      }
      return render404(env, url);
    }

    // 8. Static files fallback (404 if missing)
    const assetRes = await env.ASSETS.fetch(request);
    if (assetRes.status === 404) {
      return render404(env, url);
    }
    return assetRes;
  },
};
