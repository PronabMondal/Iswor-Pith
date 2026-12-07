import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export interface PhilosophySectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  subheading: string;
  paragraphs: readonly string[];
  closingQuote: string;
}

export function PhilosophySection({
  id = "our-philosophy",
  eyebrow,
  title,
  subheading,
  paragraphs,
  closingQuote,
}: PhilosophySectionProps) {
  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-bg-secondary py-16 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl space-y-8 text-center sm:space-y-10">
            <div className="space-y-4">
              <SectionHeading eyebrow={eyebrow} title={title} align="center" />
              <p className="font-serif text-[22px] leading-snug font-normal text-text-primary/85 sm:text-[26px] lg:text-[28px]">
                {subheading}
              </p>
            </div>

            <div
              aria-hidden="true"
              className="mx-auto flex items-center justify-center gap-3"
            >
              <span className="h-px w-10 bg-accent/60" />
              <span className="h-1.5 w-1.5 rotate-45 bg-accent" />
              <span className="h-px w-10 bg-accent/60" />
            </div>

            <div className="space-y-5">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="mx-auto max-w-2xl text-[15px] leading-[1.78] text-text-secondary sm:text-base lg:text-[17px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <blockquote className="border border-border-subtle border-t-2 border-t-accent bg-surface-white/85 px-6 py-7 sm:px-10 sm:py-9">
              <p className="font-serif italic text-[21px] leading-relaxed text-text-primary sm:text-[25px] lg:text-[27px]">
                &ldquo;{closingQuote}&rdquo;
              </p>
            </blockquote>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
