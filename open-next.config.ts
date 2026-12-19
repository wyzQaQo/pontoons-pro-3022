import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Incremental cache reads prerendered (SSG) pages from Workers static assets
// (cdn-cgi/_next_cache/<buildId>/...). This site has no ISR/revalidation, so
// the static assets cache is the right fit; "dummy" made dynamic-segment SSG
// pages (e.g. /blog/[slug]) fall through to on-demand render on Workers,
// which has no content/articles filesystem and returned 404.
const incrementalCache = () => staticAssetsIncrementalCache;

export default {
  default: { override: { wrapper: "cloudflare-node", converter: "edge", proxyExternalRequest: "fetch", incrementalCache, tagCache: "dummy", queue: "dummy" } },
  edgeExternals: ["node:crypto"],
  middleware: { external: true, override: { wrapper: "cloudflare-edge", converter: "edge", proxyExternalRequest: "fetch", incrementalCache, tagCache: "dummy", queue: "dummy" } },
};
