"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { MediaLightbox } from "@/components/media-darshan/MediaGallerySection";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type {
  MediaGalleryItem,
  VirtualAshramSectionConfig,
} from "@/data/mediaDarshanContent";
import { cn } from "@/lib/utils";

export interface VirtualAshramSectionProps {
  config: VirtualAshramSectionConfig;
  tourItems: readonly MediaGalleryItem[];
  lightboxLabels: {
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
    shareLabel: string;
    copiedLabel: string;
    downloadLabel: string;
  };
}

export function VirtualAshramSection({
  config,
  tourItems,
  lightboxLabels,
}: VirtualAshramSectionProps) {
  const [tourIndex, setTourIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const handleClose = useCallback(() => {
    setTourIndex(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  return (
    <section
      id={config.id}
      className="scroll-mt-24 border-t border-border-subtle bg-bg-primary py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Showcase Media — Left */}
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-border-subtle bg-bg-secondary shadow-sm">
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setTourIndex(0)}
                aria-label={`${config.tourModalTitle}: ${config.ctaLabel}`}
                className="group relative block aspect-[16/10] w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <Image
                  src={config.featuredImage.src}
                  alt={config.featuredImage.alt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 56vw"
                  className={cn(
                    "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none",
                    config.featuredImageClassName ?? "object-center"
                  )}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-text-primary/55 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-surface-white/40 bg-text-primary/70 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-surface-white uppercase backdrop-blur-xs">
                  {config.mediaStatusLabel}
                </span>
              </button>

              <div className="border-t border-border-subtle bg-bg-secondary/60 px-5 py-3.5 sm:px-6">
                <p className="text-xs leading-relaxed text-text-secondary sm:text-[13px]">
                  {config.mediaStatusNote}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Content — Right */}
          <Reveal delayMs={80} className="space-y-6 lg:col-span-5">
            <SectionHeading
              eyebrow={config.eyebrow}
              title={config.title}
              subtitle={config.description}
            />

            <div className="space-y-3 pt-1">
              <p className="text-[11px] font-medium tracking-[0.18em] text-text-secondary uppercase sm:text-xs">
                {config.includesHeading}
              </p>

              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {config.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[15px] text-text-primary"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <Button
                variant="primary"
                onClick={() => setTourIndex(0)}
                disabled={tourItems.length === 0}
              >
                {config.ctaLabel} &rarr;
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>

      <MediaLightbox
        title={config.tourModalTitle}
        items={tourItems}
        activeIndex={tourIndex}
        closeLabel={lightboxLabels.closeLabel}
        prevLabel={lightboxLabels.prevLabel}
        nextLabel={lightboxLabels.nextLabel}
        shareLabel={lightboxLabels.shareLabel}
        copiedLabel={lightboxLabels.copiedLabel}
        downloadLabel={lightboxLabels.downloadLabel}
        onClose={handleClose}
        onNavigate={setTourIndex}
      />
    </section>
  );
}

