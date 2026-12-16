import { createRobotsHandler } from "@omnidotdev/providers/seo";
import { createFileRoute } from "@tanstack/react-router";

/**
 * `/robots.txt`: crawl every page except the API, found through the
 * sitemap on the same host
 */
const robots = createRobotsHandler({
  comments: ["Garden"],
  disallow: ["/api/"],
  sitemaps: ["/sitemap.xml"],
});

export const Route = createFileRoute("/robots.txt")({
  server: { handlers: { GET: robots } },
});
