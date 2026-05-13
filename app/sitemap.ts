import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://maybe.pub",
      lastModified: new Date("2026-05-13"),
      changeFrequency: "yearly",
      priority: 1,
    },
    {
      url: "https://maybe.pub/origins",
      lastModified: new Date("2026-05-13"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}
