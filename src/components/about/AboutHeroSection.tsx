import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { MediaAsset } from "@/data/siteContent";

export interface AboutHeroSectionProps {
  id?: string;
  label?: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  image: MediaAsset;
}

export function AboutHeroSection({
  id = "about-hero",
  label,
  title,
  description,
  ctaLabel,
  ctaHref,
  image,
}: AboutHeroSectionProps) {
  return (
    <section
      id={id}
      className="relative overflow-x-clip border-b border-border-subtle bg-bg-primary lg:flex lg:min-h-[600px] lg:items-center xl:min-h-[640px]"
    >
      {/* Text column (stacks above image on mobile/tablet, anchors left over built-in cream fade on lg+) */}
      <Container className="relative z-10 py-10 sm:py-14 lg:py-24">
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

          <h1 className="font-serif text-[38px] leading-[1.08] font-normal tracking-[-0.015em] text-text-primary sm:text-[48px] md:text-[54px] lg:text-[56px] xl:text-[68px]">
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

      {/* Hero banner image (right-anchored crop on mobile/tablet, full-bleed on lg+) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-t border-border-subtle sm:aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto lg:border-t-0">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-right animate-[fade-in_700ms_ease-out_both] motion-reduce:animate-none"
        />
        {/* Seamless warm-ivory left edge blend on desktop so text sits cleanly on #FFFEFA */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-0 bg-gradient-to-r from-bg-primary via-bg-primary/90 via-36% to-transparent to-56%"
        />
      </div>
    </section>
  );
}
