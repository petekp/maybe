import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/review", "/explorations/", "/beats/"],
      },
    ],
    sitemap: "https://maybe.pub/sitemap.xml",
    host: "https://maybe.pub",
  };
}
