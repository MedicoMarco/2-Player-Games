import {onRequest, databaseToken, databaseClient, authenticate} from '../functions/api/push.js';
import {createWerwolfHandler} from '../functions/api/werwolf.js';
const handleWerwolf=createWerwolfHandler({databaseToken,databaseClient,authenticate});

export default {
  async fetch(request, env, ctx) {
    const path = new URL(request.url).pathname;
    if (path.startsWith('/api/werwolf/')) return handleWerwolf(request,env);
    if (path === '/api/push') {
      return onRequest({request, env, waitUntil: promise => ctx.waitUntil(promise)});
    }
    const response = await env.ASSETS.fetch(request);
    // Allow only trusted same-origin game views to be embedded.
    // The global anti-clickjacking policy remains unchanged everywhere else.
    if (['/new-games/nordschleife-development/', '/new-games/nordschleife-development/index.html', '/robot-forge/', '/robot-forge/index.html', '/werwolf/', '/werwolf/index.html', '/werwolf/online.html','/werwolf/online'].includes(path)
        && response.ok && response.headers.get('content-type')?.includes('text/html')) {
      const headers = new Headers(response.headers);
      headers.set('X-Frame-Options', 'SAMEORIGIN');
      headers.set('Cache-Control','no-cache, must-revalidate');
      const csp = headers.get('Content-Security-Policy') || "object-src 'none'; base-uri 'self'";
      headers.set('Content-Security-Policy', csp.replace(/(?:^|;)\s*frame-ancestors\s+[^;]*/gi, '').replace(/;\s*$/, '') + "; frame-ancestors 'self'");
      return new Response(response.body, {status: response.status, statusText: response.statusText, headers});
    }
    // Never let an intermediary or browser silently reuse an obsolete app shell or script.
    if (response.ok && (path === '/' || /\.(?:html|js|css|json)$/i.test(path))) {
      const headers = new Headers(response.headers);
      headers.set('Cache-Control', 'no-cache, must-revalidate');
      return new Response(response.body, {status: response.status, statusText: response.statusText, headers});
    }
    return response;
  }
};
