"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage, type Locale } from "@/context/LanguageContext";
import type { YouTubeVideoEntry } from "@/data/siteContent";

export interface YouTubeVideosSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  channelUrl: string;
  channelCtaLabel: string;
  latestBadgeLabel: string;
  watchLabel: string;
  emptyStateMessage: string;
  videos: readonly YouTubeVideoEntry[];
}

const INTL_LOCALE_BY_APP_LOCALE: Record<Locale, string> = {
  en: "en-IN",
  bn: "bn-IN",
  hi: "hi-IN",
};

function formatUploadDate(isoDate: string, locale: Locale): string {
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) {
    return isoDate;
  }
  return new Intl.DateTimeFormat(INTL_LOCALE_BY_APP_LOCALE[locale], {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(timestamp));
}

export function YouTubeVideosSection({
  id = "youtube-videos",
  eyebrow,
  title,
  subtitle,
  channelUrl,
  channelCtaLabel,
  latestBadgeLabel,
  watchLabel,
  emptyStateMessage,
  videos,
}: YouTubeVideosSectionProps) {
  const { locale } = useLanguage();
  const [featuredVideo, ...otherVideos] = videos.slice(0, 5);

  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-bg-secondary py-16 sm:py-24 lg:py-28"
    >
      <Container className="space-y-12 lg:space-y-14">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-border-subtle pb-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              subtitle={subtitle}
              className="max-w-2xl"
            />
            <Link
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 text-xs font-medium tracking-[0.16em] text-text-primary uppercase transition-colors duration-200 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none"
            >
              <span>{channelCtaLabel}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              >
                &rarr;
              </span>
            </Link>
          </div>
        </Reveal>

        {!featuredVideo ? (
          <Reveal>
            <div className="border border-border-subtle bg-bg-primary/70 px-6 py-10 text-center">
              <p className="text-sm text-text-secondary sm:text-base">
                {emptyStateMessage}
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="space-y-12">
            {/* Slot 1: Featured Latest Upload (7 / 5 editorial split) */}
            <Reveal>
              <a
                href={featuredVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 items-center gap-8 border border-border-subtle bg-bg-primary p-4 transition-colors duration-200 hover:border-accent/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-6 lg:grid-cols-12 lg:gap-12 motion-reduce:transition-none"
              >
                <div className="relative aspect-video w-full overflow-hidden border border-border-subtle bg-bg-secondary lg:col-span-7">
                  <Image
                    src={featuredVideo.thumbnailUrl}
                    alt={featuredVideo.title}
                    fill
                    sizes="(max-width: 1023px) 100vw, 56vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 bottom-4 flex h-11 w-11 items-center justify-center rounded-full border border-bg-primary/70 bg-text-primary/80 text-bg-primary backdrop-blur-xs transition-transform duration-200 group-hover:scale-105 group-hover:bg-accent group-hover:text-text-primary motion-reduce:transition-none"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="ml-0.5 h-4 w-4"
                    >
                      <path d="M8 5.14v14l11-7-11-7Z" />
                    </svg>
                  </span>
                </div>

                <div className="space-y-4 lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium tracking-[0.18em] uppercase">
                    <span className="text-accent-hover">{latestBadgeLabel}</span>
                    <span aria-hidden="true" className="text-border-subtle">
                      ·
                    </span>
                    <time
                      dateTime={featuredVideo.publishedAt}
                      className="text-text-secondary tabular-nums"
                    >
                      {formatUploadDate(featuredVideo.publishedAt, locale)}
                    </time>
                  </div>

                  <h3 className="font-serif text-[26px] leading-snug font-normal text-text-primary transition-colors duration-200 group-hover:text-accent-hover sm:text-[32px] motion-reduce:transition-none">
                    {featuredVideo.title}
                  </h3>

                  <span className="inline-flex items-center gap-2 pt-1 text-xs font-medium tracking-[0.16em] text-text-primary uppercase transition-colors duration-200 group-hover:text-accent-hover motion-reduce:transition-none">
                    <span>{watchLabel}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    >
                      &rarr;
                    </span>
                  </span>
                </div>
              </a>
            </Reveal>

            {/* Slots 2–5: Balanced 4-Column Video Row */}
            {otherVideos.length > 0 ? (
              <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                {otherVideos.map((video, index) => (
                  <Reveal key={video.id} delayMs={index * 60}>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block space-y-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <div className="relative aspect-video w-full overflow-hidden border border-border-subtle bg-bg-primary transition-colors duration-200 group-hover:border-accent/80 motion-reduce:transition-none">
                        <Image
                          src={video.thumbnailUrl}
                          alt={video.title}
                          fill
                          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 24vw"
                          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full border border-bg-primary/65 bg-text-primary/75 text-bg-primary transition-colors duration-200 group-hover:bg-accent group-hover:text-text-primary motion-reduce:transition-none"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="ml-0.5 h-3.5 w-3.5"
                          >
                            <path d="M8 5.14v14l11-7-11-7Z" />
                          </svg>
                        </span>
                      </div>

                      <div className="space-y-1.5 border-t border-border-subtle pt-3 transition-colors duration-200 group-hover:border-accent motion-reduce:transition-none">
                        <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.16em] uppercase">
                          <span className="text-accent-hover tabular-nums">
                            {String(index + 2).padStart(2, "0")}
                          </span>
                          <time
                            dateTime={video.publishedAt}
                            className="text-text-secondary tabular-nums"
                          >
                            {formatUploadDate(video.publishedAt, locale)}
                          </time>
                        </div>

                        <h3 className="line-clamp-2 font-serif text-lg leading-snug font-normal text-text-primary transition-colors duration-200 group-hover:text-accent-hover sm:text-xl motion-reduce:transition-none">
                          {video.title}
                        </h3>
                      </div>
                    </a>
                  </Reveal>
                ))}
              </div>
            ) : null}
          </div>
        )}
      </Container>
    </section>
  );
}
