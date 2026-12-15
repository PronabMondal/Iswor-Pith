import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { MediaAsset } from "@/data/siteContent";

export interface ActivitiesHeroProps {
  id?: string;
  label: string;
  title: string;
  tagline: string;
  image: MediaAsset;
}

export function ActivitiesHero({
  id = "activities-introduction",
  label,
  title,
  tagline,
  image,
}: ActivitiesHeroProps) {
  return (
    <section
      id={id}
      className="relative overflow-x-clip border-b border-border-subtle bg-bg-primary lg:flex lg:min-h-[580px] lg:items-center xl:min-h-[640px]"
    >
      {/* Editorial text column (stacks above image on mobile/tablet, anchors left over cream fade on lg+) */}
      <Container className="relative z-10 py-12 sm:py-16 lg:py-24">
        <div className="max-w-xl space-y-5 lg:max-w-lg xl:max-w-xl lg:space-y-6 animate-[fade-up_600ms_ease-out_both] motion-reduce:animate-none">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-block h-px w-8 shrink-0 bg-accent"
            />
            <p className="text-[11px] font-medium tracking-[0.2em] text-text-secondary uppercase sm:text-xs">
              {label}
            </p>
          </div>

          <h1 className="font-serif text-[42px] leading-[1.06] font-normal tracking-[-0.015em] text-text-primary sm:text-[52px] md:text-[60px] lg:text-[68px] xl:text-[76px]">
            {title}
          </h1>

          <p className="max-w-md border-l-2 border-accent pl-4 font-serif text-[22px] leading-snug text-text-primary/85 sm:text-[26px] lg:text-[28px]">
            {tagline}
          </p>
        </div>
      </Container>

      {/* Full-width foundation photograph (tightly framed on mobile/tablet, full-bleed on lg+) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-t border-border-subtle sm:aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto lg:border-t-0">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[84%_center] sm:object-right animate-[fade-in_700ms_ease-out_both] motion-reduce:animate-none"
        />
        {/* Seamless warm-ivory left edge blend on desktop so typography stays crisp on #FFFEFA */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-0 bg-gradient-to-r from-bg-primary via-bg-primary/90 via-38% to-transparent to-58%"
        />
      </div>
    </section>
  );
}
