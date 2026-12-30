import { HomePageClient } from "@/components/home/HomePageClient";
import { getLatestPosts } from "@/lib/blog";

export default async function HomePage() {
  const latestPosts = await getLatestPosts(3);
  return <HomePageClient latestPosts={latestPosts} />;
}
