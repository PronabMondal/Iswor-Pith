"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type {
  GalleryCategoryId,
  MediaGalleryItem,
  PhotoGallerySectionConfig,
} from "@/data/mediaDarshanContent";
import { cn } from "@/lib/utils";

export interface MediaLightboxProps {
  title?: string;
  items: readonly MediaGalleryItem[];
  activeIndex: number | null;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  shareLabel: string;
  copiedLabel: string;
  downloadLabel: string;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function MediaLightbox({
  title,
  items,
  activeIndex,
  closeLabel,
  prevLabel,
  nextLabel,
  shareLabel,
  copiedLabel,
  downloadLabel,
  onClose,
  onNavigate,
}: MediaLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  const showPrevious = useCallback(() => {
    if (activeIndex === null || items.length === 0) {
      return;
    }
    onNavigate((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onNavigate]);

  const showNext = useCallback(() => {
    if (activeIndex === null || items.length === 0) {
      return;
    }
    onNavigate((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onNavigate]);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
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
  }, [activeIndex, onClose, showPrevious, showNext]);

  const handleShare = async () => {
    if (!activeItem) {
      return;
    }
    const shareUrl = `${window.location.origin}${window.location.pathname}#photo-gallery`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: activeItem.title,
          text: activeItem.caption,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(`${activeItem.title} — ${shareUrl}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore cancelled share
    }
  };

  if (!activeItem || activeIndex === null) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title ? `${title}: ${activeItem.title}` : activeItem.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-text-primary/85 p-4 backdrop-blur-xs sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-lg border border-border-subtle bg-bg-primary shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-border-subtle px-5 py-3.5 sm:px-6">
          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-[0.18em] text-accent-hover uppercase">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")} &middot;{" "}
              {activeItem.categoryLabel}
            </p>
            <h3 className="truncate font-serif text-xl font-normal text-text-primary sm:text-2xl">
              {activeItem.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery preview"
            className="shrink-0 rounded-sm border border-border-subtle bg-surface-white px-3 py-1.5 text-xs font-medium tracking-wide text-text-primary transition-colors hover:border-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {closeLabel} &times;
          </button>
        </div>

        <div className="relative aspect-[16/10] w-full bg-[#1C1B16]">
          <Image
            src={activeItem.image.src}
            alt={activeItem.image.alt}
            fill
            sizes="(max-width: 1023px) 100vw, 896px"
            className="object-contain"
          />
        </div>

        <div className="flex flex-col gap-4 border-t border-border-subtle px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-sm leading-relaxed text-text-secondary">
            {activeItem.caption}
          </p>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="rounded-sm border border-border-subtle bg-surface-white px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {copied ? copiedLabel : shareLabel}
            </button>

            {activeItem.allowDownload ? (
              <a
                href={activeItem.image.src}
                download
                className="rounded-sm border border-border-subtle bg-surface-white px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {downloadLabel}
              </a>
            ) : null}

            {items.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous image"
                  className="rounded-sm border border-border-subtle bg-surface-white px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  &larr; {prevLabel}
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="rounded-sm border border-border-subtle bg-surface-white px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {nextLabel} &rarr;
                </button>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export interface MediaGallerySectionProps {
  config: PhotoGallerySectionConfig;
}

export function MediaGallerySection({ config }: MediaGallerySectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategoryId>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") {
      return config.items;
    }
    return config.items.filter((item) => item.categoryId === activeCategory);
  }, [activeCategory, config.items]);

  const handleClose = useCallback(() => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const handleExploreClick = () => {
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const leadPreview = config.items[0];
  const secondaryPreviews = config.items.slice(1, 3);

  return (
    <section
      id={config.id}
      className="scroll-mt-24 border-t border-border-subtle bg-bg-primary py-16 sm:py-20 lg:py-28"
    >
      <Container className="space-y-12 lg:space-y-16">
        {/* Alternating Intro Row: Text Left, Collage Right */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="space-y-6 lg:col-span-5">
            <SectionHeading
              eyebrow={config.eyebrow}
              title={config.title}
              subtitle={config.description}
            />

            <div className="space-y-3 pt-1">
              <p className="text-[11px] font-medium tracking-[0.18em] text-text-secondary uppercase sm:text-xs">
                {config.categoriesHeading}
              </p>

              <div className="relative -mx-5 sm:-mx-8 lg:mx-0">
                <div className="overflow-x-auto scroll-smooth px-5 py-1 [scrollbar-width:none] snap-x snap-proximity sm:px-8 lg:overflow-visible lg:px-0 lg:py-0 [&::-webkit-scrollbar]:hidden">
                  <div className="flex flex-nowrap items-center gap-2 pr-8 lg:flex-wrap lg:pr-0">
                    {config.categories
                      .filter((category) => category.id !== "all")
                      .map((category) => (
                        <button
                          key={category.id}
                          type="button"
                          onClick={(event) => {
                            setActiveCategory(category.id);
                            event.currentTarget.scrollIntoView({
                              behavior: "smooth",
                              block: "nearest",
                              inline: "center",
                            });
                            handleExploreClick();
                          }}
                          className="shrink-0 snap-start whitespace-nowrap rounded-full border border-border-subtle bg-bg-secondary/70 px-3.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:bg-bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          {category.label}
                        </button>
                      ))}
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-bg-primary to-transparent lg:hidden"
                />
              </div>
            </div>

            <div className="pt-2">
              <Button variant="primary" onClick={handleExploreClick}>
                {config.ctaLabel} &rarr;
              </Button>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              {leadPreview ? (
                <button
                  type="button"
                  onClick={(event) => {
                    lastTriggerRef.current = event.currentTarget;
                    setActiveCategory("all");
                    setActiveIndex(0);
                  }}
                  aria-label={`Open gallery view: ${leadPreview.title}`}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border-subtle bg-bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:col-span-7 sm:aspect-auto sm:min-h-[340px]"
                >
                  <Image
                    src={leadPreview.image.src}
                    alt={leadPreview.image.alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 35vw"
                    className={cn(
                      "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none",
                      leadPreview.imageClassName ?? "object-center"
                    )}
                  />
                </button>
              ) : null}

              {secondaryPreviews.length > 0 ? (
                <div className="grid grid-cols-2 gap-4 sm:col-span-5 sm:grid-cols-1">
                  {secondaryPreviews.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={(event) => {
                        lastTriggerRef.current = event.currentTarget;
                        setActiveCategory("all");
                        setActiveIndex(idx + 1);
                      }}
                      aria-label={`Open gallery view: ${item.title}`}
                      className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border-subtle bg-bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:aspect-[16/11]"
                    >
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        fill
                        sizes="(max-width: 1023px) 50vw, 24vw"
                        className={cn(
                          "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none",
                          item.imageClassName ?? "object-center"
                        )}
                      />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>

        {/* Interactive Categorized Gallery Grid */}
        <div
          ref={gridRef}
          className="scroll-mt-24 space-y-8 border-t border-border-subtle pt-10"
        >
          {/* Horizontal Scrollable Category Navigation */}
          <div className="relative -mx-5 sm:-mx-8 lg:mx-0">
            <div
              role="tablist"
              aria-label={config.categoriesHeading}
              className="overflow-x-auto scroll-smooth px-5 py-1.5 [scrollbar-width:none] snap-x snap-proximity sm:px-8 lg:px-0 [&::-webkit-scrollbar]:hidden"
            >
              <div className="flex w-max min-w-full flex-nowrap items-center justify-start gap-2.5 pr-8 lg:justify-center lg:gap-3 lg:pr-0">
                {config.categories.map((category) => {
                  const isActive = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={(event) => {
                        setActiveCategory(category.id);
                        setActiveIndex(null);
                        event.currentTarget.scrollIntoView({
                          behavior: "smooth",
                          block: "nearest",
                          inline: "center",
                        });
                      }}
                      className={cn(
                        "shrink-0 snap-start whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-sm",
                        isActive
                          ? "border-accent bg-accent text-text-primary"
                          : "border-border-subtle bg-surface-white text-text-secondary hover:border-accent/70 hover:text-text-primary"
                      )}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-bg-primary to-transparent lg:hidden"
            />
          </div>

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:gap-x-8">
              {filteredItems.map((item, index) => (
                <Reveal key={item.id} delayMs={index * 50}>
                  <button
                    type="button"
                    onClick={(event) => {
                      lastTriggerRef.current = event.currentTarget;
                      setActiveIndex(index);
                    }}
                    aria-label={`Open gallery view: ${item.title}`}
                    className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border-subtle bg-bg-secondary transition-colors duration-200 group-hover:border-accent/80 motion-reduce:transition-none">
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        fill
                        sizes="(max-width: 639px) 100vw, 50vw"
                        className={cn(
                          "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none",
                          item.imageClassName ?? "object-center"
                        )}
                      />
                    </div>

                    <div className="pt-3.5">
                      <p className="text-[11px] font-medium tracking-[0.16em] text-accent-hover uppercase">
                        {item.categoryLabel}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-normal text-text-primary transition-colors group-hover:text-accent-hover">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-border-subtle bg-bg-secondary/45 px-6 py-12 text-center">
              <p className="mx-auto max-w-lg text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                {config.emptyCategoryMessage}
              </p>
              <div className="mt-5">
                <Button
                  variant="secondary"
                  onClick={() => setActiveCategory("all")}
                >
                  {config.viewAllLabel}
                </Button>
              </div>
            </div>
          )}
        </div>
      </Container>

      <MediaLightbox
        items={filteredItems}
        activeIndex={activeIndex}
        closeLabel={config.closeLabel}
        prevLabel={config.prevLabel}
        nextLabel={config.nextLabel}
        shareLabel={config.shareLabel}
        copiedLabel={config.copiedLabel}
        downloadLabel={config.downloadLabel}
        onClose={handleClose}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
