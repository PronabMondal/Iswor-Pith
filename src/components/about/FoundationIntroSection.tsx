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
    <section id={id} className="bg-bg-primary py-16 sm:py-20 lg:py-28">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl space-y-8 sm:space-y-10">
            <div className="space-y-5">
              <SectionHeading
                as="h1"
                eyebrow={eyebrow}
                title={title}
                titleClassName="text-[40px] leading-[1.08] sm:text-[48px] lg:text-[64px]"
              />
              <p className="font-serif text-[22px] leading-snug font-normal text-text-primary/85 sm:text-[26px] lg:text-[28px]">
                {tagline}
              </p>
            </div>

            <div className="space-y-5">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] leading-[1.78] text-text-secondary sm:text-base lg:text-[17px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <blockquote className="border-l-2 border-accent bg-bg-secondary/50 px-6 py-5 sm:px-8 sm:py-6">
              <p className="font-serif italic text-[20px] leading-relaxed text-text-primary sm:text-[23px] lg:text-[25px]">
                &ldquo;{closingQuote}&rdquo;
              </p>
            </blockquote>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
