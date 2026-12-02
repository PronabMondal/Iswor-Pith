import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export interface IntroSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function IntroSection({
  id = "introduction",
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
}: IntroSectionProps) {
  return (
    <section id={id} className="bg-bg-primary py-16 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <SectionHeading eyebrow={eyebrow} title={title} align="center" />
            <p className="mx-auto max-w-2xl text-[15px] leading-relaxed text-text-secondary sm:text-base lg:text-lg">
              {description}
            </p>
            {ctaLabel && ctaHref ? (
              <div className="pt-2">
                <Button href={ctaHref} variant="text" className="text-sm">
                  {ctaLabel} &rarr;
                </Button>
              </div>
            ) : null}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
