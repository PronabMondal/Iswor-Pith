import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export interface FoundationIntroSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  tagline: string;
  paragraphs: readonly string[];
  closingQuote: string;
}

export function FoundationIntroSection({
  id = "about-foundation",
  eyebrow,
  title,
  tagline,
  paragraphs,
  closingQuote,
}: FoundationIntroSectionProps) {
  return (
    <section id={id} className="bg-bg-primary py-16 sm:py-24 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="space-y-6 lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading eyebrow={eyebrow} title={title} />

            <p className="font-serif text-[22px] leading-snug font-normal text-text-primary/85 sm:text-[25px] lg:text-[26px]">
              {tagline}
            </p>

            <blockquote className="border-l-2 border-accent bg-bg-secondary/45 px-5 py-4 sm:px-6 sm:py-5">
              <p className="font-serif italic text-[19px] leading-relaxed text-text-primary sm:text-[21px]">
                &ldquo;{closingQuote}&rdquo;
              </p>
            </blockquote>
          </Reveal>

          <Reveal delayMs={90} className="space-y-5 lg:col-span-7 lg:pt-2">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "text-[16px] leading-[1.8] text-text-primary/90 sm:text-[17px] lg:text-[18px]"
                    : "text-[15px] leading-[1.82] text-text-secondary sm:text-base lg:text-[17px]"
                }
              >
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
