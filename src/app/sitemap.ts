import type { MetadataRoute } from "next";

/** Canonical URLs only: "/" is the primary (Indonesian) page, "/en" is English.
 *  The old "/id" 301s to "/" in middleware and must not be listed here. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://sapastay.ai.id/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://sapastay.ai.id/en",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
