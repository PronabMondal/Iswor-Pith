import type { MetadataRoute } from "next";
import { DONATE_NAV_ITEM, PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { SITE_METADATA } from "@/data/siteContent";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...PRIMARY_NAV_ITEMS, DONATE_NAV_ITEM];

  return routes.map((item) => ({
    url: `${SITE_METADATA.url}${item.href}`,
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));
}
