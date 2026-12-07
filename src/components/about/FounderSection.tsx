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
      className="border-t border-border-subtle bg-bg-primary py-16 sm:py-20 lg:py-28"
    >
      <Container className="space-y-12 lg:space-y-14">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} />
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="space-y-5">
              <MediaFrame
                image={image}
                placeholderNote={placeholderNote}
                aspectRatio="4/5"
                sizes="(max-width: 1023px) 100vw, 40vw"
              />
              <div className="border-l-2 border-accent pl-4">
                <h3 className="font-serif text-[28px] leading-tight font-normal text-text-primary sm:text-[32px]">
                  {name}
                </h3>
                <p className="mt-1 text-sm font-medium tracking-wide text-text-secondary">
                  {designation}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={90} className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              {bioParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] leading-[1.78] text-text-secondary sm:text-base lg:text-[17px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="space-y-5 pt-2">
              <h3 className="font-serif text-[24px] leading-snug font-normal text-text-primary sm:text-[28px]">
                {expertiseHeading}
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {expertiseAreas.map((area) => (
                  <article
                    key={area.number}
                    className="border border-border-subtle bg-bg-secondary/35 p-5 transition-colors duration-200 hover:border-accent/70 sm:p-6 motion-reduce:transition-none"
                  >
                    <h4 className="font-serif text-[22px] leading-snug font-normal text-text-primary">
                      <span className="mr-1.5 text-accent-hover">
                        {area.number}.
                      </span>
                      {area.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                      {area.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-1">
              {closingParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] leading-[1.78] text-text-secondary sm:text-base lg:text-[17px]"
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
