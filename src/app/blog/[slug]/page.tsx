import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticleShell } from "@/components/blog/BlogArticleShell";
import { BlogPostRenderer } from "@/components/blog/BlogPostRenderer";
import { getAllPublishedPosts, getPostBySlug } from "@/lib/blog";

export interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllPublishedPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: post.coverImage
      ? {
          images: [{ url: post.coverImage }],
        }
      : undefined,
  };
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <BlogArticleShell post={post}>
      <BlogPostRenderer document={post.content} />
    </BlogArticleShell>
  );
}
