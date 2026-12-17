import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export interface ActivitiesCTAProps {
  id?: string;
  title: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export function ActivitiesCTA({
  id = "join-our-journey",
  title,
  description,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
}: ActivitiesCTAProps) {
  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-bg-secondary py-16 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal>
          <div className="border border-border-subtle bg-bg-primary/80 px-6 py-12 text-center sm:px-12 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-2xl space-y-6">
              <SectionHeading title={title} align="center" />

              <p className="mx-auto max-w-xl text-[15px] leading-relaxed text-text-secondary sm:text-base lg:text-[17px]">
                {description}
              </p>

              <div className="flex flex-col items-center justify-center gap-3.5 pt-2 sm:flex-row sm:gap-4">
                <Button
                  href={primaryCtaHref}
                  variant="primary"
                  className="w-full px-8 py-3.5 text-sm sm:w-auto"
                >
                  {primaryCtaLabel}
                </Button>
                <Button
                  href={secondaryCtaHref}
                  variant="secondary"
                  className="w-full px-8 py-3.5 text-sm sm:w-auto"
                >
                  {secondaryCtaLabel}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
