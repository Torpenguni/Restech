import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/schema";

// AI search/answer crawlers are allowed on purpose (PRD §8): being cited in ChatGPT, Perplexity,
// Claude and Google AI answers is a goal. Also check Cloudflare → Security → Bots ("Block AI bots" /
// managed robots.txt) is NOT overriding this file.
const aiSearchBots = ["OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "Perplexity-User", "Claude-SearchBot", "Claude-User", "ClaudeBot", "Google-Extended", "Applebot-Extended", "Bingbot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      ...aiSearchBots.map((userAgent) => ({ userAgent, allow: "/", disallow: ["/api/"] })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
