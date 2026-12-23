// mamasandmentors.com/blog
// The posts are written in Ligna (Mamas & Mentors Blog). Ligna serves them on a
// behind-the-scenes address (SOURCE). This function fetches each blog page from
// there and rewrites its links so readers only ever see mamasandmentors.com/blog.
import { dressPage } from '../lib/blog-theme.js';

const SOURCE_HOST = 'blogsource.mamasandmentors.com';
const SOURCE = `https://${SOURCE_HOST}`;
const PUBLIC = 'https://mamasandmentors.com';

// Any form of the source address: https://, http:// or //, with or without www.
const HOST_RE = /(?:https?:)?\/\/(?:www\.)?blogsource\.mamasandmentors\.com/gi;
const REWRITE_TYPES = /text\/html|xml|json|javascript|text\/css/i;

export function rewrite(body) {
  return body
    // Blog pages: show them on the public address.
    .replace(new RegExp(HOST_RE.source + '(?=/blog(?:[/?#"\'\\s)]|$))', 'gi'), PUBLIC)
    // Everything else from the source (pictures, scripts, styles) keeps loading from Ligna.
    .replace(HOST_RE, SOURCE)
    // Root-relative files outside /blog (pictures, scripts, styles) would hit the main
    // site, so load them from Ligna. Page links like /about stay on mamasandmentors.com.
    .replace(/((?:src|poster|data-src)=["'])\/(?!\/)/gi, `$1${SOURCE}/`)
    .replace(/(href=["'])\/(?!\/|blog(?:[/?#"']|$))([^"'?#]*\.[a-z0-9]{2,5}(?:[?#][^"']*)?["'])/gi, `$1${SOURCE}/$2`)
    .replace(/(srcset=["'])\/(?!\/)/gi, `$1${SOURCE}/`)
    .replace(/(url\(\s*["']?)\/(?!\/)/gi, `$1${SOURCE}/`);
}

// Ligna points the page's canonical and og:url tags at its own hidden address
// (often its home page), so search engines would credit blogsource instead of
// this site. Point them at the address the reader is on, unless they already
// name a mamasandmentors.com/blog page.
export function fixCanonical(html, path) {
  const here = PUBLIC + path;
  const keep = (value) => value.toLowerCase().startsWith(PUBLIC + '/blog');
  return html
    .replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi, (tag) =>
      tag.replace(/\bhref=(["'])([^"']*)\1/i, (m, q, v) => (keep(v) ? m : `href=${q}${here}${q}`)))
    .replace(/<meta\b[^>]*\b(?:property|name)=["'](?:og:url|twitter:url)["'][^>]*>/gi, (tag) =>
      tag.replace(/\bcontent=(["'])([^"']*)\1/i, (m, q, v) => (keep(v) ? m : `content=${q}${here}${q}`)));
}

export default async (request) => {
  const url = new URL(request.url);
  let res;
  try {
    res = await fetch(SOURCE + url.pathname + url.search, {
      method: request.method,
      headers: {
        accept: request.headers.get('accept') || '*/*',
        'accept-language': request.headers.get('accept-language') || 'en-US',
        'user-agent': request.headers.get('user-agent') || 'mamasandmentors.com',
      },
      body: ['GET', 'HEAD'].includes(request.method) ? undefined : await request.arrayBuffer(),
      redirect: 'manual',
    });
  } catch {
    return new Response('The blog is taking a moment to load. Please refresh the page.', {
      status: 502,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }

  const headers = new Headers(res.headers);
  const location = headers.get('location');
  if (location) headers.set('location', rewrite(location));
  headers.delete('content-length');
  headers.delete('content-encoding');
  headers.delete('content-security-policy');

  const type = headers.get('content-type') || '';
  if (!REWRITE_TYPES.test(type) || request.method === 'HEAD') {
    return new Response(res.body, { status: res.status, headers });
  }
  if (url.searchParams.has('mm-debug-source')) {
    // TEMPORARY: show the raw Ligna response so the design fix can be checked. Remove before merge.
    const raw = await res.text();
    return new Response(`status ${res.status}\ncontent-type ${type}\n\n${raw}`, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }
  let text = rewrite(await res.text());
  if (/text\/html/i.test(type)) text = dressPage(fixCanonical(text, url.pathname), url.pathname);
  return new Response(text, { status: res.status, headers });
};

export const config = { path: ['/blog', '/blog/*'] };
