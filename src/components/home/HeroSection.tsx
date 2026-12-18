"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { HeroImageConfig } from "@/data/siteContent";
import { cn } from "@/lib/utils";

const HERO_CAROUSEL_INTERVAL_MS = 5000;

export interface HeroSectionProps {
  id?: string;
  label?: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  image: HeroImageConfig;
  images?: readonly HeroImageConfig[];
}

export function HeroSection({
  id = "hero",
  label,
  title,
  description,
  ctaLabel,
  ctaHref,
  image,
  images,
}: HeroSectionProps) {
  const slides = images && images.length > 0 ? images : [image];
  const hasCarousel = slides.length > 1;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!hasCarousel) {
      return;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, HERO_CAROUSEL_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [hasCarousel, slides.length]);

  return (
    <section
      id={id}
      className="relative overflow-x-clip border-b border-border-subtle bg-bg-primary lg:flex lg:min-h-[600px] lg:items-center xl:min-h-[640px]"
    >
      {/* Text column (stacks above image on mobile/tablet, anchors left over white fade on desktop) */}
      <Container className="relative z-20 py-10 sm:py-14 lg:py-24">
        <div className="max-w-lg space-y-5 lg:max-w-md xl:max-w-xl lg:space-y-6 animate-[fade-up_600ms_ease-out_both] motion-reduce:animate-none">
          {label ? (
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-px w-8 shrink-0 bg-accent"
              />
              <p className="text-[11px] font-medium tracking-[0.2em] text-text-secondary uppercase sm:text-xs">
                {label}
              </p>
            </div>
          ) : null}

          <h1 className="font-serif text-[38px] leading-[1.08] font-normal tracking-[-0.015em] text-text-primary sm:text-[48px] md:text-[54px] lg:text-[56px] xl:text-[70px]">
            {title}
          </h1>

          {description ? (
            <p className="max-w-md text-[15px] leading-relaxed text-text-secondary sm:text-base lg:text-lg">
              {description}
            </p>
          ) : null}

          {ctaLabel && ctaHref ? (
            <div className="pt-2">
              <Button
                href={ctaHref}
                variant="primary"
                className="px-7 py-3.5 text-sm"
              >
                {ctaLabel}
              </Button>
            </div>
          ) : null}
        </div>
      </Container>

      {/* Hero banner stage: left side locked to warm ivory, right visual blends cleanly on loop */}
      <div className="relative z-0 aspect-[4/3] w-full overflow-hidden border-t border-border-subtle bg-bg-primary sm:aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto lg:border-t-0">
        {slides.map((slide, index) => {
          const isBaseSlide = index === 0;
          const isActive = index === activeIndex;

          return (
            <Image
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              fill
              priority
              loading="eager"
              sizes="100vw"
              aria-hidden={!isActive}
              className={cn(
                "object-cover object-right-top will-change-[opacity]",
                isBaseSlide
                  ? "z-0 opacity-100 animate-[fade-in_700ms_ease-out_both] motion-reduce:animate-none"
                  : cn(
                      "z-10 transition-opacity duration-[1500ms] ease-in-out motion-reduce:transition-none",
                      isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                    )
              )}
            />
          );
        })}

        {/* Desktop warm-ivory left edge mask keeps left side rock-solid while only the right side blends */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-0 z-20 bg-gradient-to-r from-bg-primary via-bg-primary/92 via-34% to-transparent to-54%"
        />
      </div>
    </section>
  );
}
