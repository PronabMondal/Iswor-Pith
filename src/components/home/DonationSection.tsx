import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export interface DonationSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function DonationSection({
  id = "donation",
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
}: DonationSectionProps) {
  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-bg-primary py-16 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal>
          <div className="border border-border-subtle bg-bg-secondary/55 px-6 py-12 text-center sm:px-12 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-2xl space-y-6">
              <SectionHeading eyebrow={eyebrow} title={title} align="center" />
              {description ? (
                <p className="mx-auto max-w-xl text-[15px] leading-relaxed text-text-secondary sm:text-base">
                  {description}
                </p>
              ) : null}
              {ctaLabel && ctaHref ? (
                <div className="pt-2">
                  <Button
                    href={ctaHref}
                    variant="primary"
                    className="px-8 py-3.5 text-sm"
                  >
                    {ctaLabel}
                  </Button>
                </div>
              ) : null}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
