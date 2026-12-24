"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { DailyWisdomSectionConfig } from "@/data/mediaDarshanContent";

export interface DailyWisdomSectionProps {
  config: DailyWisdomSectionConfig;
}

export function DailyWisdomSection({ config }: DailyWisdomSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleShare = async (
    id: string,
    quote: string,
    attribution?: string
  ) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#${config.id}`;
    const text = attribution
      ? `"${quote}" — ${attribution}`
      : `"${quote}"`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: config.title,
          text,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(`${text}\n${shareUrl}`);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2400);
    } catch {
      // Ignore cancelled share
    }
  };

  return (
    <section
      id={config.id}
      className="scroll-mt-24 border-t border-border-subtle bg-bg-secondary py-16 sm:py-20 lg:py-28"
    >
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow={config.eyebrow}
            title={config.title}
            subtitle={config.description}
            align="center"
          />
        </Reveal>

        {/* Featured Editorial Thought */}
        <Reveal delayMs={60}>
          <div className="mx-auto max-w-4xl rounded-xl border border-border-subtle bg-bg-primary px-6 py-10 text-center shadow-xs sm:px-12 sm:py-14">
            <p className="text-[11px] font-medium tracking-[0.2em] text-accent-hover uppercase">
              {config.featuredThought.label}
            </p>

            <blockquote className="mt-5 font-serif text-[30px] leading-[1.25] font-normal italic text-text-primary sm:text-[38px] lg:text-[42px]">
              &ldquo;{config.featuredThought.quote}&rdquo;
            </blockquote>

            {config.featuredThought.reflection ? (
              <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-text-secondary sm:text-base lg:text-[17px]">
                {config.featuredThought.reflection}
              </p>
            ) : null}

            <div className="mt-7 flex flex-col items-center justify-center gap-4 border-t border-border-subtle pt-6 sm:flex-row sm:gap-6">
              {config.featuredThought.attribution ? (
                <p className="text-xs font-medium tracking-[0.14em] text-text-secondary uppercase">
                  — {config.featuredThought.attribution}
                </p>
              ) : null}

              <button
                type="button"
                onClick={() =>
                  handleShare(
                    config.featuredThought.id,
                    config.featuredThought.quote,
                    config.featuredThought.attribution
                  )
                }
                className="rounded-sm border border-border-subtle bg-surface-white px-4 py-2 text-xs font-medium tracking-wide text-text-primary transition-colors hover:border-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {copiedId === config.featuredThought.id
                  ? config.copiedLabel
                  : config.shareLabel}
              </button>
            </div>
          </div>
        </Reveal>

        {/* Scriptural Teaching + Archive */}
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal delayMs={100}>
            <article className="flex h-full flex-col justify-between rounded-lg border border-border-subtle bg-bg-primary/90 p-6 sm:p-8">
              <div className="space-y-4">
                <p className="text-[11px] font-medium tracking-[0.18em] text-accent-hover uppercase">
                  {config.scripturalTeaching.label}
                </p>
                <blockquote className="font-serif text-2xl leading-snug font-normal text-text-primary">
                  &ldquo;{config.scripturalTeaching.quote}&rdquo;
                </blockquote>
                {config.scripturalTeaching.reflection ? (
                  <p className="text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                    {config.scripturalTeaching.reflection}
                  </p>
                ) : null}
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-border-subtle pt-4">
                {config.scripturalTeaching.attribution ? (
                  <span className="text-xs tracking-wide text-text-secondary">
                    — {config.scripturalTeaching.attribution}
                  </span>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={() =>
                    handleShare(
                      config.scripturalTeaching.id,
                      config.scripturalTeaching.quote,
                      config.scripturalTeaching.attribution
                    )
                  }
                  className="text-xs font-medium text-text-primary underline-offset-4 hover:text-accent-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {copiedId === config.scripturalTeaching.id
                    ? config.copiedLabel
                    : config.shareLabel}
                </button>
              </div>
            </article>
          </Reveal>

          <Reveal delayMs={140}>
            <div className="flex h-full flex-col justify-between rounded-lg border border-border-subtle bg-bg-primary/90 p-6 sm:p-8">
              <div className="space-y-4">
                <p className="text-[11px] font-medium tracking-[0.18em] text-text-secondary uppercase">
                  {config.archiveHeading}
                </p>

                {config.archive.length > 0 ? (
                  <ul className="divide-y divide-border-subtle">
                    {config.archive.map((entry) => (
                      <li key={entry.id} className="py-3 first:pt-0 last:pb-0">
                        <p className="font-serif text-lg text-text-primary">
                          &ldquo;{entry.quote}&rdquo;
                        </p>
                        {entry.attribution ? (
                          <p className="mt-1 text-xs text-text-secondary">
                            — {entry.attribution}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                    {config.archiveEmptyMessage}
                  </p>
                )}
              </div>

              <div className="mt-6 border-t border-border-subtle pt-4">
                <p className="text-[11px] font-medium tracking-[0.16em] text-text-secondary uppercase">
                  {config.includesHeading}
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {config.includes.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border-subtle bg-bg-secondary/70 px-3 py-1 text-xs text-text-primary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

