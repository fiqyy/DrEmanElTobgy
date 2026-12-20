// Runs only for source map requests (see run_worker_first in wrangler.jsonc).
// Vercel refuses these files with 403 and a one-line body, so this does the same.
// Every other path is served straight from the static assets.
export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname.endsWith(".map")) {
      return new Response("\n", { status: 403 });
    }
    return env.ASSETS.fetch(request);
  },
};
