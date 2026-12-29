import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  // Crawlers must be able to read noindex on previews and project details.
  const sitemap = site
    ? `Sitemap: ${new URL("/sitemap-index.xml", site)}\n`
    : "";
  return new Response(`User-agent: *\nAllow: /\n${sitemap}`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
