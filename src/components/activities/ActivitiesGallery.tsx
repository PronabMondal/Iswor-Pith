"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { GalleryPhotoItem } from "@/data/activitiesContent";
import { cn } from "@/lib/utils";

export interface ActivitiesGalleryProps {
  id?: string;
  label: string;
  title: string;
  subtitle?: string;
  items: readonly GalleryPhotoItem[];
}

const ASPECT_CLASSES: Record<NonNullable<GalleryPhotoItem["aspectRatio"]>, string> = {
  "4/3": "aspect-[4/3]",
  "4/5": "aspect-[4/5]",
  "1/1": "aspect-square",
};

export function ActivitiesGallery({
  id = "our-journey",
  label,
  title,
  subtitle,
  items,
}: ActivitiesGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + items.length) % items.length
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        showPrevious();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrevious, showNext]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-bg-primary py-16 sm:py-20 lg:py-28"
    >
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow={label}
            title={title}
            subtitle={subtitle}
            align="center"
          />
        </Reveal>

        {/* Masonry-style editorial arrangement */}
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3 lg:gap-6 lg:space-y-6">
          {items.map((item, index) => {
            const aspectClass = ASPECT_CLASSES[item.aspectRatio ?? "4/3"];

            return (
              <Reveal
                key={item.id}
                delayMs={index * 55}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={(event) => {
                    lastTriggerRef.current = event.currentTarget;
                    setActiveIndex(index);
                  }}
                  aria-label={`Open gallery view: ${item.title}`}
                  className="group block w-full border border-border-subtle bg-surface-white text-left transition-colors duration-200 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
                >
                  <div
                    className={cn(
                      "relative w-full overflow-hidden bg-bg-secondary/70",
                      aspectClass
                    )}
                  >
                    {item.image ? (
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className={cn(
                          "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
                          item.imageClassName ?? "object-center"
                        )}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-5">
                        <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-border-subtle bg-bg-primary/70 px-4 text-center">
                          <span
                            aria-hidden="true"
                            className="mb-2.5 inline-block h-px w-8 bg-accent/70"
                          />
                          <span className="text-xs tracking-wide text-text-secondary">
                            {item.placeholderNote}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-border-subtle px-5 py-4">
                    <h3 className="font-serif text-xl font-normal text-text-primary transition-colors duration-200 group-hover:text-accent-hover motion-reduce:transition-none">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-sm">
                      {item.caption}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </Container>

      {/* Accessible Lightbox Dialog */}
      {activeItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-text-primary/80 p-4 backdrop-blur-xs sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-3xl border border-border-subtle bg-bg-primary shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border-subtle px-5 py-3.5 sm:px-6">
              <div>
                <p className="text-[11px] font-medium tracking-[0.18em] text-accent-hover uppercase">
                  {String((activeIndex ?? 0) + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </p>
                <h3 className="font-serif text-xl font-normal text-text-primary sm:text-2xl">
                  {activeItem.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery preview"
                className="border border-border-subtle bg-surface-white px-3 py-1.5 text-xs font-medium tracking-wide text-text-primary transition-colors hover:border-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Close &times;
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-secondary">
              {activeItem.image ? (
                <Image
                  src={activeItem.image.src}
                  alt={activeItem.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className={cn(
                    "object-cover",
                    activeItem.imageClassName ?? "object-center"
                  )}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-8">
                  <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-border-subtle bg-bg-primary/70 px-6 text-center">
                    <span
                      aria-hidden="true"
                      className="mb-3 inline-block h-px w-10 bg-accent/80"
                    />
                    <p className="text-sm text-text-secondary">
                      {activeItem.placeholderNote}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-4 border-t border-border-subtle px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-sm text-text-secondary">{activeItem.caption}</p>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous gallery item"
                  className="border border-border-subtle bg-surface-white px-3.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  &larr; Prev
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next gallery item"
                  className="border border-border-subtle bg-surface-white px-3.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Next &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
