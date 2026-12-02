import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { HeroImageConfig } from "@/data/siteContent";

export interface HeroSectionProps {
  id?: string;
  label?: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  image: HeroImageConfig;
}

export function HeroSection({
  id = "hero",
  label,
  title,
  description,
  ctaLabel,
  ctaHref,
  image,
}: HeroSectionProps) {
  return (
    <section
      id={id}
      className="relative overflow-x-clip border-b border-border-subtle bg-bg-primary md:-mt-20 md:flex md:min-h-[680px] md:items-center md:pt-20 lg:min-h-[86vh] xl:min-h-[88vh]"
    >
      {/* Text column (stacks above image on mobile, anchors left on tablet/desktop) */}
      <Container className="relative z-10 py-10 sm:py-12 md:py-24 lg:py-28">
        <div className="max-w-md space-y-5 lg:max-w-lg lg:space-y-6 animate-[fade-up_600ms_ease-out_both] motion-reduce:animate-none">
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

          <h1 className="font-serif text-[38px] leading-[1.08] font-normal tracking-[-0.015em] text-text-primary sm:text-[46px] md:text-[54px] lg:text-[66px] xl:text-[72px]">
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

      {/* Architectural hero image (3:2 stacked frame on mobile, shifted right & full-bleed on md+) */}
      <div className="relative aspect-[3/2] w-full overflow-hidden border-t border-border-subtle md:absolute md:inset-y-0 md:right-0 md:left-[20%] md:w-auto md:aspect-auto md:border-t-0 lg:left-[24%] xl:left-[26%]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="(max-width: 767px) 100vw, 80vw"
          className="object-cover object-center md:object-[55%_55%] animate-[fade-in_700ms_ease-out_both] motion-reduce:animate-none"
        />
        {/* Soft left-edge blend into warm-ivory background for crisp text contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-0 bg-gradient-to-r from-bg-primary via-bg-primary/85 via-38% to-transparent to-68% lg:via-bg-primary/70 lg:via-28% lg:to-58%"
        />
        {/* Subtle top wash behind the translucent header on tablet/desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-bg-primary/50 to-transparent"
        />
      </div>
    </section>
  );
}
