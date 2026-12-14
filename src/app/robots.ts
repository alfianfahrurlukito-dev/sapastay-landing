import type { MetadataRoute } from "next";

/**
 * AI crawler policy: everything is allowed.
 * - Search discovery (Google, Bing, ChatGPT Search, Perplexity, Claude
 *   search, Meta AI): allowed — this feeds citations and rankings.
 * - Model training (GPTBot, ClaudeBot, meta-externalagent, Google-Extended):
 *   also allowed — owner decision (13 Dec 2026) to open training crawlers
 *   for maximum AI visibility.
 * User-triggered fetchers (ChatGPT-User, Claude-User, Perplexity-User) are
 * intentionally not listed; vendors handle those outside robots.txt.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "PerplexityBot",
          "Claude-SearchBot",
          "meta-webindexer",
          "facebookexternalhit",
          "GPTBot",
          "ClaudeBot",
          "meta-externalagent",
          "Google-Extended",
        ],
        allow: "/",
      },
    ],
    sitemap: "https://sapastay.ai.id/sitemap.xml",
    host: "https://sapastay.ai.id",
  };
}
