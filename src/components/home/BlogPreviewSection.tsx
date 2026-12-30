"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage, type Locale } from "@/context/LanguageContext";
import type { BlogPostSummary } from "@/lib/blog";

export interface BlogPreviewSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  ctaLabel: string;
  readArticleLabel: string;
  minReadSuffix: string;
  emptyMessage: string;
  hideWhenEmpty?: boolean;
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

export function BlogPreviewSection({
  id = "reflections",
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  readArticleLabel,
  minReadSuffix,
  emptyMessage,
  hideWhenEmpty = false,
  posts,
}: BlogPreviewSectionProps) {
  const { locale } = useLanguage();

  if (hideWhenEmpty && posts.length === 0) {
    return null;
  }

  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-bg-secondary py-16 sm:py-24 lg:py-28"
    >
      <Container className="space-y-12">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-border-subtle pb-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              subtitle={subtitle}
              className="max-w-2xl"
            />

            <Link
              href="/blog"
              className="group inline-flex shrink-0 items-center gap-2 text-xs font-medium tracking-[0.16em] text-text-primary uppercase transition-colors duration-200 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none"
            >
              <span>{ctaLabel}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              >
                &rarr;
              </span>
            </Link>
          </div>
        </Reveal>

        {posts.length === 0 ? (
          <Reveal>
            <div className="border border-border-subtle bg-bg-primary/75 px-6 py-10 text-center">
              <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                {emptyMessage}
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {posts.map((post, index) => (
              <Reveal key={post.slug} delayMs={index * 60}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col justify-between border-t border-border-subtle pt-5 transition-colors duration-200 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-medium tracking-[0.16em] uppercase">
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
                    </div>

                    <h3 className="font-serif text-[24px] leading-snug font-normal text-text-primary transition-colors duration-200 group-hover:text-accent-hover sm:text-[26px] motion-reduce:transition-none">
                      {post.title}
                    </h3>

                    <p className="line-clamp-3 text-sm leading-relaxed text-text-secondary">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between text-xs font-medium tracking-[0.14em] uppercase">
                    <span className="inline-flex items-center gap-2 text-text-primary transition-colors duration-200 group-hover:text-accent-hover motion-reduce:transition-none">
                      <span>{readArticleLabel}</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                      >
                        &rarr;
                      </span>
                    </span>
                    <span className="text-[11px] text-text-secondary tabular-nums">
                      {post.readingMinutes} {minReadSuffix}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
