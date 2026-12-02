import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { MediaAsset } from "@/data/siteContent";

export interface AboutSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  paragraphs?: readonly string[];
  ctaLabel?: string;
  ctaHref?: string;
  image?: MediaAsset;
  placeholderNote?: string;
}

export function AboutSection({
  id = "about",
  eyebrow,
  title,
  paragraphs = [],
  ctaLabel,
  ctaHref,
  image,
  placeholderNote,
}: AboutSectionProps) {
  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-bg-primary py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <MediaFrame
              image={image}
              placeholderNote={placeholderNote}
              aspectRatio="4/3"
              sizes="(max-width: 1023px) 100vw, 50vw"
            />
          </Reveal>

          <Reveal delayMs={100} className="space-y-6 lg:col-span-6">
            <SectionHeading eyebrow={eyebrow} title={title} />

            {paragraphs.length > 0 ? (
              <div className="space-y-4">
                {paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="max-w-xl text-[15px] leading-relaxed text-text-secondary sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : null}

            {ctaLabel && ctaHref ? (
              <div className="pt-2">
                <Button href={ctaHref} variant="secondary">
                  {ctaLabel}
                </Button>
              </div>
            ) : null}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
