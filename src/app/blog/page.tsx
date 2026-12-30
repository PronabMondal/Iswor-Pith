import type { Metadata } from "next";
import { BlogIndexClient } from "@/components/blog/BlogIndexClient";
import { getAllPublishedPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Reflections",
  description:
    "Spiritual reflections, Satsang notes, and writings from ISWOR Foundation.",
};

export default async function BlogPage() {
  const posts = await getAllPublishedPosts();
  return <BlogIndexClient posts={posts} />;
}
