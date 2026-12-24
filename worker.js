const SAFE_SLUG_RE = /^[a-z0-9-]+$/i;
const DEFAULT_ORIGIN = 'https://rajasthanvacancy.online';
const PRODUCTION_HOST = 'rajasthanvacancy.online';
const ADS_TXT_LINE = 'google.com, pub-3176571184961509, DIRECT, f08c47fec0942fa0\n';

const VALID_CANONICAL_CATEGORIES = new Set([
  'news',
  'yojana',
  'scholarship',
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

const ALLOWED_ROOT_QUERY_KEYS = new Set([
  'category',
  ...TRACKING_PARAMS,
]);

function escapeAttr(val) {
  return val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function setCanonicalHeader(headers, canonicalUrl, isMirrorHost) {
  if (!isMirrorHost) {
    headers.set('Link', `<${canonicalUrl}>; rel="canonical"`);
    headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
}

async function render410(env, url) {
  const res = await fetchAsset(env, url.origin, '/410.html');
  const headers = new Headers({
    'Content-Type': 'text/html; charset=utf-8',
    'X-Robots-Tag': 'noindex, nofollow',
    'Cache-Control': 'public, max-age=3600',
  });
  if (res.ok) {
    return new Response(await res.text(), { status: 410, headers });
  }
  return new Response(
    '<!doctype html><html lang="hi"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>410 Gone | Rajasthan Vacancy</title></head><body style="font-family:system-ui,sans-serif;background:#F8F7F4;color:#1C1917;padding:48px 16px;text-align:center;"><h1>410 – This URL Has Been Permanently Removed</h1><p>यह लिंक स्थायी रूप से हटा दिया गया है। ताज़ा अपडेट के लिए होमपेज पर जाएं।</p><p><a href="/" style="color:#0B63CE;font-weight:700;">Rajasthan Vacancy Home</a></p></body></html>',
    { status: 410, headers }
  );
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

    // 1. Immediately return HTTP 410 Gone for unwanted or dead query URLs across all hosts (?policy=, ?link=, ?tag=, dead ?vacancy=/?page=)
    if (url.pathname === '/410.html') {
      return render410(env, url);
    }

    const queryKeys = Array.from(url.searchParams.keys());
    const hasHardRemovedQuery = queryKeys.some((rawKey) => {
      const key = rawKey.toLowerCase();
      if (url.pathname === '/') {
        return !ALLOWED_ROOT_QUERY_KEYS.has(key);
      }
      return !TRACKING_PARAMS.includes(key);
    });
    if (hasHardRemovedQuery) {
      return render410(env, url);
    }

    if (url.pathname === '/' && url.searchParams.has('category')) {
      const catParam = url.searchParams.get('category')?.trim().toLowerCase();
      if (!catParam || !VALID_CANONICAL_CATEGORIES.has(catParam)) {
        return render410(env, url);
      }
    }

    // 2. Canonicalize www. and http:// -> https://rajasthanvacancy.online with HTTP 301
    if (isReadMethod) {
      if (rawHost === `www.${PRODUCTION_HOST}` || (rawHost === PRODUCTION_HOST && url.protocol === 'http:')) {
        return Response.redirect(`${DEFAULT_ORIGIN}${url.pathname}${url.search}`, 301);
      }
    }

    const redirectOrigin = rawHost === PRODUCTION_HOST ? DEFAULT_ORIGIN : url.origin;

    // 3. Block direct crawling of internal SSR fragments or /404.html
    if (url.pathname.startsWith('/_ssr/') || url.pathname === '/404.html') {
      return render404(env, url);
    }

    // 4. Handle GET/HEAD redirects & URL normalization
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
          ...(isMirrorHost
            ? {}
            : { 'Strict-Transport-Security': 'max-age=31536000; includeSubDomains' }),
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
      headers.set('X-Content-Type-Options', 'nosniff');
      if (url.pathname.endsWith('.xml')) {
        headers.set('Content-Type', 'application/xml; charset=utf-8');
        headers.set('X-Robots-Tag', isMirrorHost ? 'noindex, nofollow' : 'all');
        headers.set('Cache-Control', 'public, max-age=900, stale-while-revalidate=3600');
      } else {
        headers.set('Content-Type', 'text/plain; charset=utf-8');
        headers.set('Cache-Control', 'public, max-age=3600');
      }
      return new Response(await res.text(), { status: 200, headers });
    }

    const htmlCacheControl = isMirrorHost
      ? 'no-cache'
      : 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400';

    // 6. Homepage & canonical category handling (any other query rejected as 410)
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
          headers.set('Cache-Control', htmlCacheControl);
          headers.set('X-Content-Type-Options', 'nosniff');
          headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
          setCanonicalHeader(headers, canonicalUrl, isMirrorHost);
          const html = applyHostRobots(await catRes.text(), headers, isMirrorHost);
          return new Response(html, { status: 200, headers });
        }
      }

      if (Array.from(url.searchParams.keys()).length > 0) {
        return render410(env, url);
      }

      const homeRes = await fetchAsset(env, url.origin, '/index.html');
      if (!homeRes.ok) return render404(env, url);

      const headers = new Headers(homeRes.headers);
      headers.set('Content-Type', 'text/html; charset=utf-8');
      headers.set('X-Robots-Tag', 'index, follow, max-image-preview:large');
      headers.set('Cache-Control', htmlCacheControl);
      headers.set('X-Content-Type-Options', 'nosniff');
      headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
      setCanonicalHeader(headers, `${DEFAULT_ORIGIN}/`, isMirrorHost);

      const html = applyHostRobots(await homeRes.text(), headers, isMirrorHost);
      return new Response(html, { status: 200, headers });
    }

    // 7. Clean post/policy routes (enforce lowercase, trailing slash 301, 410 Gone for removed posts/tools)
    const hasExtension = /\.[a-z0-9]+$/i.test(url.pathname);
    if (!hasExtension) {
      const rawSlug = url.pathname.replace(/^\/+|\/+$/g, '');
      const slug = rawSlug.toLowerCase();
      if (SAFE_SLUG_RE.test(slug)) {
        const pageRes = await fetchAsset(env, url.origin, `/${slug}/index.html`);
        if (!pageRes.ok) {
          if (slug.includes('-')) {
            return render410(env, url);
          }
          return render404(env, url);
        }

        // Normalize missing trailing slash or uppercase characters with 301
        if (isReadMethod && (url.pathname !== `/${slug}/` || url.search !== '')) {
          return Response.redirect(`${redirectOrigin}/${slug}/`, 301);
        }

        const canonicalUrl = `${DEFAULT_ORIGIN}/${slug}/`;
        const headers = new Headers(pageRes.headers);
        headers.set('Content-Type', 'text/html; charset=utf-8');
        headers.set('X-Robots-Tag', 'index, follow, max-image-preview:large');
        headers.set('Cache-Control', htmlCacheControl);
        headers.set('X-Content-Type-Options', 'nosniff');
        headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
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
