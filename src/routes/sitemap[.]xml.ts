import { createSitemapHandler } from "@omnidotdev/providers/seo";
import { createFileRoute } from "@tanstack/react-router";

/**
 * `/sitemap.xml`: the public pages at their canonical URLs, named in
 * `robots.txt`. Add each new public page here
 */
const sitemap = createSitemapHandler({
  origin: "https://garden.omni.dev",
  paths: ["/", "/visualizer"],
});

export const Route = createFileRoute("/sitemap.xml")({
  server: { handlers: { GET: ({ request }) => sitemap(request) } },
});
