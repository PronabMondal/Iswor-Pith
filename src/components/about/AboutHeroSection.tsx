import Image from "next/image";
import type { MediaAsset } from "@/data/siteContent";

export interface AboutHeroSectionProps {
  id?: string;
  image: MediaAsset;
}

export function AboutHeroSection({
  id = "about-hero",
  image,
}: AboutHeroSectionProps) {
  return (
    <section
      id={id}
      aria-label="ISWR Foundation banner"
      className="relative w-full overflow-hidden border-b border-border-subtle bg-bg-secondary"
    >
      <div className="relative h-[50vh] min-h-[320px] max-h-[760px] w-full sm:h-[60vh] sm:min-h-[420px] lg:h-[72vh] lg:min-h-[520px]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center md:object-[50%_52%] animate-[fade-in_700ms_ease-out_both] motion-reduce:animate-none"
        />
        {/* Subtle warm top and bottom edge washes for header/section continuity */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg-primary/25 via-transparent to-bg-primary/25"
        />
      </div>
    </section>
  );
}
