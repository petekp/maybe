import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://maybe.pub",
      lastModified: new Date("2026-05-14"),
      changeFrequency: "yearly",
      priority: 1,
    },
  ];
}
