import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { MediaPreviewItem } from "@/data/siteContent";

export interface MediaDarshanSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  items: readonly MediaPreviewItem[];
}

export function MediaDarshanSection({
  id = "media-darshan",
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaHref = "/media-darshan",
  items,
}: MediaDarshanSectionProps) {
  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-bg-secondary py-16 sm:py-20 lg:py-24"
    >
      <Container className="space-y-12">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
            {ctaLabel && ctaHref ? (
              <Button href={ctaHref} variant="text" className="self-start md:self-auto">
                {ctaLabel} &rarr;
              </Button>
            ) : null}
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {items.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 60}>
              <Link
                href={ctaHref}
                className="group block space-y-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <MediaFrame
                  image={item.image}
                  placeholderNote={item.placeholderNote}
                  aspectRatio="4/5"
                  sizes="(max-width: 1023px) 50vw, 25vw"
                  hoverZoom
                  className="transition-colors duration-200 ease-out group-hover:border-accent/70 motion-reduce:transition-none"
                />
                <p className="text-xs tracking-wide text-text-secondary transition-colors duration-200 group-hover:text-text-primary motion-reduce:transition-none">
                  {item.title}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
