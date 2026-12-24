import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { MediaDarshanOverviewConfig } from "@/data/mediaDarshanContent";

export interface MediaDarshanOverviewProps {
  config: MediaDarshanOverviewConfig;
}

export function MediaDarshanOverview({ config }: MediaDarshanOverviewProps) {
  return (
    <section
      id={config.id}
      className="bg-bg-primary pt-14 pb-16 sm:pt-18 sm:pb-20 lg:pt-22 lg:pb-24"
    >
      <Container className="space-y-12 sm:space-y-14">
        <Reveal>
          <SectionHeading
            as="h1"
            eyebrow={config.eyebrow}
            title={config.title}
            subtitle={config.subtitle}
            align="center"
            titleClassName="text-[38px] sm:text-[48px] lg:text-[56px]"
          />
        </Reveal>

        <div className="flex flex-col gap-5 sm:gap-6">
          {config.cards.map((card, index) => (
            <Reveal key={card.id} delayMs={index * 55}>
              <a
                href={card.href}
                style={{
                  backgroundColor: card.backgroundColor,
                  borderColor: card.borderColor,
                  color: card.textColor,
                }}
                className="group flex min-h-[168px] w-full flex-col items-center justify-center rounded-xl border px-6 py-10 text-center transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-14px_rgba(41,40,32,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:min-h-[184px] sm:px-10 sm:py-12 motion-reduce:transform-none motion-reduce:transition-none"
              >
                <h2
                  className="font-serif text-[28px] leading-tight font-medium tracking-[-0.01em] sm:text-[34px] lg:text-[38px]"
                  style={{ color: card.textColor }}
                >
                  {card.title}
                </h2>

                <p
                  className="mt-3 max-w-2xl text-[15px] leading-relaxed sm:text-base lg:text-[17px]"
                  style={{ color: card.mutedTextColor }}
                >
                  {card.description}
                </p>

                <span
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium tracking-wide underline-offset-4 transition-colors duration-200 group-hover:underline sm:text-[15px]"
                  style={{ color: card.textColor }}
                >
                  <span>{card.ctaLabel}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
                  >
                    &rarr;
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

