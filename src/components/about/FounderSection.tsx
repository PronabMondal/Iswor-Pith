import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ExpertiseArea } from "@/data/aboutContent";
import type { MediaAsset } from "@/data/siteContent";

export interface FounderSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  name: string;
  designation: string;
  image?: MediaAsset;
  placeholderNote: string;
  bioParagraphs: readonly string[];
  expertiseHeading: string;
  expertiseAreas: readonly ExpertiseArea[];
  closingParagraphs: readonly string[];
}

export function FounderSection({
  id = "founder",
  eyebrow,
  title,
  name,
  designation,
  image,
  placeholderNote,
  bioParagraphs,
  expertiseHeading,
  expertiseAreas,
  closingParagraphs,
}: FounderSectionProps) {
  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-bg-primary py-16 sm:py-24 lg:py-28"
    >
      <Container className="space-y-12 lg:space-y-16">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} />
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="space-y-5">
              <div className="border border-border-subtle bg-bg-secondary/45 p-2.5 sm:p-3">
                <MediaFrame
                  image={image}
                  placeholderNote={placeholderNote}
                  aspectRatio="2/3"
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  imageClassName="object-[50%_75%]"
                />
              </div>
              <div className="border-l-2 border-accent pl-4">
                <h3 className="whitespace-pre-line font-serif text-[28px] leading-tight font-normal text-text-primary sm:text-[32px]">
                  {name}
                </h3>
                <p className="mt-1 text-sm font-medium tracking-wide text-text-secondary">
                  {designation}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={90} className="space-y-10 lg:col-span-7">
            <div className="space-y-5">
              {bioParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? "text-[16px] leading-[1.8] text-text-primary/90 sm:text-[17px] lg:text-[18px]"
                      : "text-[15px] leading-[1.8] text-text-secondary sm:text-base lg:text-[17px]"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="space-y-6 pt-2">
              <h3 className="font-serif text-[24px] leading-snug font-normal text-text-primary sm:text-[28px]">
                {expertiseHeading}
              </h3>

              <div className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
                {expertiseAreas.map((area) => (
                  <article
                    key={area.number}
                    className="border-t border-border-subtle pt-5 transition-colors duration-200 hover:border-accent motion-reduce:transition-none"
                  >
                    <p className="text-[11px] font-medium tracking-[0.18em] text-accent-hover tabular-nums">
                      {area.number}
                    </p>
                    <h4 className="mt-1.5 font-serif text-[22px] leading-snug font-normal text-text-primary">
                      {area.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                      {area.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="space-y-5 border-t border-border-subtle pt-8">
              {closingParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] leading-[1.8] text-text-secondary sm:text-base lg:text-[17px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
