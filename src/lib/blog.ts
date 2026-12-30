import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { createReader } from "@keystatic/core/reader";
import type { DocumentElement } from "@keystatic/core";
import keystaticConfig from "../../keystatic.config";

export interface BlogPostSummary {
  slug: string;
  title: string;
  publishedDate: string;
  author: string;
  category: string;
  excerpt: string;
  coverImage: string | null;
  readingMinutes: number;
}

export interface BlogPostFull extends BlogPostSummary {
  content: DocumentElement[];
}

function getReader() {
  return createReader(process.cwd(), keystaticConfig);
}

function collectNodeText(node: unknown): string {
  if (!node || typeof node !== "object") {
    return "";
  }
  const candidate = node as { text?: unknown; children?: unknown[] };
  if (typeof candidate.text === "string") {
    return candidate.text;
  }
  if (Array.isArray(candidate.children)) {
    return candidate.children.map(collectNodeText).join(" ");
  }
  return "";
}

function estimateReadingMinutes(elements: readonly DocumentElement[]): number {
  const plainText = elements.map(collectNodeText).join(" ").trim();
  const wordCount = plainText ? plainText.split(/\s+/).length : 0;
  return Math.max(1, Math.ceil(wordCount / 200));
}

export async function getAllPublishedPosts(): Promise<BlogPostSummary[]> {
  const blogDir = resolve(process.cwd(), "content", "blog");
  if (!existsSync(blogDir)) {
    return [];
  }

  try {
    const reader = getReader();
    const entries = await reader.collections.posts.all();
    const summaries: BlogPostSummary[] = [];

    for (const { slug, entry } of entries) {
      if (entry.draft) {
        continue;
      }

      const document = await entry.content();
      summaries.push({
        slug,
        title: entry.title,
        publishedDate: entry.publishedDate,
        author: entry.author,
        category: entry.category,
        excerpt: entry.excerpt,
        coverImage: entry.coverImage ?? null,
        readingMinutes: estimateReadingMinutes(document),
      });
    }

    summaries.sort(
      (a, b) => Date.parse(b.publishedDate) - Date.parse(a.publishedDate)
    );

    return summaries;
  } catch {
    return [];
  }
}

export async function getLatestPosts(limit = 3): Promise<BlogPostSummary[]> {
  const all = await getAllPublishedPosts();
  return all.slice(0, limit);
}

export async function getPostBySlug(slug: string): Promise<BlogPostFull | null> {
  const blogDir = resolve(process.cwd(), "content", "blog");
  if (!existsSync(blogDir)) {
    return null;
  }

  try {
    const reader = getReader();
    const entry = await reader.collections.posts.read(slug);
    if (!entry || entry.draft) {
      return null;
    }

    const document = await entry.content();
    return {
      slug,
      title: entry.title,
      publishedDate: entry.publishedDate,
      author: entry.author,
      category: entry.category,
      excerpt: entry.excerpt,
      coverImage: entry.coverImage ?? null,
      readingMinutes: estimateReadingMinutes(document),
      content: document,
    };
  } catch {
    return null;
  }
}
