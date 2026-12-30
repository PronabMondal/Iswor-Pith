import type { MetadataRoute } from "next";
import { SITE_METADATA } from "@/data/siteContent";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/keystatic", "/api/keystatic"],
    },
    sitemap: `${SITE_METADATA.url}/sitemap.xml`,
  };
}
