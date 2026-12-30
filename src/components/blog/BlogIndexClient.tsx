"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { useLanguage, type Locale } from "@/context/LanguageContext";
import type { BlogPostSummary } from "@/lib/blog";
import { getLocalizedBundle } from "@/data/i18n";
import { cn } from "@/lib/utils";

export interface BlogIndexClientProps {
  posts: readonly BlogPostSummary[];
}

const INTL_LOCALE: Record<Locale, string> = {
  en: "en-IN",
  bn: "bn-IN",
  hi: "hi-IN",
};

function formatPostDate(isoDate: string, locale: Locale): string {
  const ts = Date.parse(isoDate);
  if (Number.isNaN(ts)) {
    return isoDate;
  }
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(ts));
}

export function BlogIndexClient({ posts }: BlogIndexClientProps) {
  const { locale } = useLanguage();
  const labels = getLocalizedBundle(locale).blog;
  const [selectedCategory, setSelectedCategory] = useState<string>("__all__");

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(posts.map((post) => post.category).filter(Boolean))
    );
    return unique;
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "__all__") {
      return posts;
    }
    return posts.filter((post) => post.category === selectedCategory);
  }, [posts, selectedCategory]);

  return (
    <section className="bg-bg-primary py-14 sm:py-20 lg:py-24">
      <Container className="space-y-12 lg:space-y-16">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 border-b border-border-subtle pb-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block h-px w-8 shrink-0 bg-accent"
                />
                <p className="text-[11px] font-medium tracking-[0.2em] text-accent-hover uppercase sm:text-xs">
                  {labels.eyebrow}
                </p>
              </div>
              <h1 className="font-serif text-[38px] leading-[1.08] font-normal tracking-[-0.015em] text-text-primary sm:text-[48px] lg:text-[58px]">
                {labels.title}
              </h1>
            </div>

            <p className="max-w-xl text-[15px] leading-[1.78] text-text-secondary sm:text-base lg:col-span-5 lg:text-[17px]">
              {labels.subtitle}
            </p>
          </div>
        </Reveal>

        {categories.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("__all__")}
              aria-pressed={selectedCategory === "__all__"}
              className={cn(
                "border px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                selectedCategory === "__all__"
                  ? "border-accent bg-accent text-text-primary"
                  : "border-border-subtle bg-transparent text-text-secondary hover:border-accent/60 hover:text-text-primary"
              )}
            >
              {labels.allCategoriesLabel}
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
                className={cn(
                  "border px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  selectedCategory === category
                    ? "border-accent bg-accent text-text-primary"
                    : "border-border-subtle bg-transparent text-text-secondary hover:border-accent/60 hover:text-text-primary"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        ) : null}

        {filteredPosts.length === 0 ? (
          <Reveal>
            <div className="border border-border-subtle bg-bg-secondary/45 px-6 py-14 text-center sm:px-12">
              <p className="font-serif text-2xl font-normal text-text-primary">
                {labels.emptyHeading}
              </p>
              <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-text-secondary sm:text-base">
                {labels.emptyMessage}
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="divide-y divide-border-subtle border-y border-border-subtle">
            {filteredPosts.map((post, index) => (
              <Reveal key={post.slug} delayMs={index * 45}>
                <article className="py-8 sm:py-10">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group grid grid-cols-1 items-center gap-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:grid-cols-12 lg:gap-10"
                  >
                    {post.coverImage ? (
                      <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-subtle bg-bg-secondary lg:col-span-4">
                        <Image
                          src={post.coverImage}
                          alt={post.title}
                          fill
                          sizes="(max-width: 1023px) 100vw, 32vw"
                          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                        />
                      </div>
                    ) : null}

                    <div
                      className={cn(
                        "space-y-3",
                        post.coverImage ? "lg:col-span-8" : "lg:col-span-12"
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium tracking-[0.16em] uppercase">
                        <span className="text-accent-hover">{post.category}</span>
                        <span aria-hidden="true" className="text-border-subtle">
                          ·
                        </span>
                        <time
                          dateTime={post.publishedDate}
                          className="text-text-secondary tabular-nums"
                        >
                          {formatPostDate(post.publishedDate, locale)}
                        </time>
                        <span aria-hidden="true" className="text-border-subtle">
                          ·
                        </span>
                        <span className="text-text-secondary tabular-nums">
                          {post.readingMinutes} {labels.minReadSuffix}
                        </span>
                      </div>

                      <h2 className="font-serif text-[26px] leading-snug font-normal text-text-primary transition-colors duration-200 group-hover:text-accent-hover sm:text-[32px] motion-reduce:transition-none">
                        {post.title}
                      </h2>

                      <p className="max-w-3xl text-sm leading-[1.75] text-text-secondary sm:text-[15px]">
                        {post.excerpt}
                      </p>

                      <span className="inline-flex items-center gap-2 pt-1 text-xs font-medium tracking-[0.16em] text-text-primary uppercase transition-colors duration-200 group-hover:text-accent-hover motion-reduce:transition-none">
                        <span>{labels.readArticleLabel}</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                        >
                          &rarr;
                        </span>
                      </span>
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
