import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { WorkAreaItem } from "@/data/siteContent";

export interface WorkAreasSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  items: readonly WorkAreaItem[];
}

export function WorkAreasSection({
  id = "areas-of-work",
  eyebrow,
  title,
  subtitle,
  items,
}: WorkAreasSectionProps) {
  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-bg-secondary py-16 sm:py-20 lg:py-24"
    >
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {items.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 75}>
              <article className="group flex h-full flex-col border border-border-subtle bg-surface-white transition-colors duration-200 ease-out hover:border-accent/70 motion-reduce:transition-none">
                <MediaFrame
                  image={item.image}
                  placeholderNote={item.placeholderNote}
                  aspectRatio="4/3"
                  sizes="(max-width: 767px) 100vw, 33vw"
                  hoverZoom
                  className="border-0 border-b border-border-subtle"
                />
                <div className="flex flex-1 flex-col justify-between space-y-4 p-6 sm:p-7">
                  <div className="space-y-2.5">
                    <h3 className="font-serif text-2xl font-normal tracking-tight text-text-primary">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-1">
                    <Button href={item.href} variant="text" className="px-0 text-sm">
                      {item.linkLabel} &rarr;
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
