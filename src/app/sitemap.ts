import type { MetadataRoute } from "next";
import { DONATE_NAV_ITEM, PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { SITE_METADATA } from "@/data/siteContent";
import { getAllPublishedPosts } from "@/lib/blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [
    ...PRIMARY_NAV_ITEMS,
    { label: "Reflections", href: "/blog" },
    DONATE_NAV_ITEM,
  ];
  const posts = await getAllPublishedPosts();

  const staticEntries: MetadataRoute.Sitemap = routes.map((item) => ({
    url: `${SITE_METADATA.url}${item.href}`,
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_METADATA.url}/blog/${post.slug}`,
    lastModified: post.publishedDate,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticEntries, ...postEntries];
}
