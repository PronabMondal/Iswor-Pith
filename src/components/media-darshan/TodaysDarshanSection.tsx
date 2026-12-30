"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TodaysDarshanSectionConfig } from "@/data/mediaDarshanContent";
import { cn } from "@/lib/utils";

export interface TodaysDarshanSectionProps {
  config: TodaysDarshanSectionConfig;
}

export function TodaysDarshanSection({ config }: TodaysDarshanSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showArchive, setShowArchive] = useState(false);
  const [copied, setCopied] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const hasEntries = config.entries.length > 0;
  const activeEntry = hasEntries ? config.entries[activeIndex] : null;

  const handleShare = async () => {
    if (!activeEntry) {
      return;
    }

    const shareUrl = `${window.location.origin}${window.location.pathname}#${config.id}`;
    const shareText = `${activeEntry.title} (${activeEntry.dateLabel}) — ${activeEntry.message}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: activeEntry.title,
          text: shareText,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // User cancelled share or clipboard unavailable
    }
  };

  const handleFocusDarshan = () => {
    frameRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    frameRef.current?.focus({ preventScroll: true });
  };

  return (
    <section
      id={config.id}
      className="scroll-mt-24 border-t border-border-subtle bg-bg-secondary py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Featured Darshan Frame — Left */}
          <Reveal className="lg:col-span-6">
            <div
              ref={frameRef}
              tabIndex={-1}
              className="overflow-hidden rounded-lg border border-border-subtle bg-bg-primary shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {activeEntry ? (
                <div>
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg-secondary sm:aspect-[4/3]">
                    <Image
                      src={activeEntry.image.src}
                      alt={activeEntry.image.alt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 48vw"
                      className={cn(
                        "object-cover",
                        activeEntry.imageClassName ?? "object-center"
                      )}
                    />
                  </div>

                  <div className="space-y-4 p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[11px] font-medium tracking-[0.18em] text-accent-hover uppercase">
                        {activeEntry.dateLabel}
                      </p>
                      <button
                        type="button"
                        onClick={handleShare}
                        className="text-xs font-medium tracking-wide text-text-primary underline-offset-4 hover:text-accent-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        {copied ? config.copiedLabel : config.shareLabel}
                      </button>
                    </div>

                    <h3 className="font-serif text-2xl font-normal text-text-primary">
                      {activeEntry.title}
                    </h3>

                    <p className="font-serif text-lg leading-relaxed italic text-text-primary/90">
                      &ldquo;{activeEntry.message}&rdquo;
                    </p>

                    {activeEntry.attribution ? (
                      <p className="text-xs tracking-wide text-text-secondary">
                        — {activeEntry.attribution}
                      </p>
                    ) : null}

                    {config.entries.length > 1 ? (
                      <div className="flex items-center justify-between border-t border-border-subtle pt-4">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex(
                              (current) =>
                                (current - 1 + config.entries.length) %
                                config.entries.length
                            )
                          }
                          className="rounded-sm border border-border-subtle bg-surface-white px-3.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          &larr; {config.previousLabel}
                        </button>
                        <span className="text-xs text-text-secondary">
                          {activeIndex + 1} / {config.entries.length}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex(
                              (current) => (current + 1) % config.entries.length
                            )
                          }
                          className="rounded-sm border border-border-subtle bg-surface-white px-3.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          {config.nextLabel} &rarr;
                        </button>
                      </div>
                    ) : null}
                  </div>
                </div>
              ) : config.featuredImage ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg-secondary">
                  <Image
                    src={config.featuredImage.src}
                    alt={config.featuredImage.alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 48vw"
                    className={cn(
                      "object-cover",
                      config.featuredImageClassName ?? "object-center"
                    )}
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center p-6 text-center sm:aspect-[5/4] sm:p-10">
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-md border border-dashed border-border-subtle bg-bg-secondary/50 px-6 py-8">
                    <span
                      aria-hidden="true"
                      className="mb-4 inline-block h-px w-10 bg-accent"
                    />
                    <h3 className="font-serif text-2xl font-normal text-text-primary sm:text-[28px]">
                      {config.emptyTitle}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                      {config.emptyMessage}
                    </p>
                    <p className="mt-5 text-[11px] tracking-[0.14em] text-text-secondary/80 uppercase">
                      {config.emptyHint}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          {/* Content — Right */}
          <Reveal delayMs={80} className="space-y-6 lg:col-span-6">
            <SectionHeading
              eyebrow={config.eyebrow}
              title={config.title}
              subtitle={config.description}
            />

            <div className="space-y-3 pt-1">
              <p className="text-[11px] font-medium tracking-[0.18em] text-text-secondary uppercase sm:text-xs">
                {config.includesHeading}
              </p>

              <ul className="space-y-2.5">
                {config.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[15px] text-text-primary sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block h-px w-5 shrink-0 bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {config.entries.length > 1 ? (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  variant="secondary"
                  onClick={() => setShowArchive((value) => !value)}
                  aria-expanded={showArchive}
                >
                  {showArchive
                    ? config.hideArchiveLabel
                    : config.archiveToggleLabel}
                </Button>
              </div>
            ) : null}

            {showArchive && config.entries.length > 1 ? (
              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
                {config.entries.map((entry, index) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(index);
                      handleFocusDarshan();
                    }}
                    className={cn(
                      "rounded-md border p-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                      index === activeIndex
                        ? "border-accent bg-bg-primary"
                        : "border-border-subtle bg-bg-primary/60 hover:border-accent/60"
                    )}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-bg-secondary">
                      <Image
                        src={entry.image.src}
                        alt={entry.image.alt}
                        fill
                        sizes="180px"
                        className={cn(
                          "object-cover",
                          entry.imageClassName ?? "object-center"
                        )}
                      />
                    </div>
                    <p className="mt-2 truncate text-xs font-medium text-text-primary">
                      {entry.dateLabel}
                    </p>
                  </button>
                ))}
              </div>
            ) : null}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

