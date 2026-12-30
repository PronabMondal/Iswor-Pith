"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { useLanguage, type Locale } from "@/context/LanguageContext";
import { getLocalizedBundle } from "@/data/i18n";
import type { BlogPostSummary } from "@/lib/blog";

export interface BlogArticleShellProps {
  post: BlogPostSummary;
  children: ReactNode;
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
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(ts));
}

export function BlogArticleShell({ post, children }: BlogArticleShellProps) {
  const { locale } = useLanguage();
  const labels = getLocalizedBundle(locale).blog;

  return (
    <article className="bg-bg-primary py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl space-y-10">
          <Reveal className="space-y-6">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-text-secondary uppercase transition-colors hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transition-none"
              >
                &larr;
              </span>
              <span>{labels.backToBlogLabel}</span>
            </Link>

            <div className="space-y-4 border-b border-border-subtle pb-8">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium tracking-[0.18em] uppercase">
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

              <h1 className="font-serif text-[34px] leading-[1.12] font-normal tracking-[-0.015em] text-text-primary sm:text-[46px] lg:text-[52px]">
                {post.title}
              </h1>

              <p className="font-serif text-lg leading-relaxed text-text-primary/80 sm:text-xl">
                {post.excerpt}
              </p>

              <p className="pt-1 text-xs font-medium tracking-[0.14em] text-text-secondary uppercase">
                {labels.byAuthorPrefix} {post.author}
              </p>
            </div>
          </Reveal>

          {post.coverImage ? (
            <Reveal delayMs={60}>
              <div className="border border-border-subtle bg-bg-secondary/45 p-2 sm:p-2.5">
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-border-subtle bg-bg-secondary">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    priority
                    sizes="(max-width: 767px) 100vw, 768px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </Reveal>
          ) : null}

          <Reveal delayMs={100}>{children}</Reveal>

          <div className="border-t border-border-subtle pt-8">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-text-primary uppercase transition-colors hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transition-none"
              >
                &larr;
              </span>
              <span>{labels.backToBlogLabel}</span>
            </Link>
          </div>
        </div>
      </Container>
    </article>
  );
}
