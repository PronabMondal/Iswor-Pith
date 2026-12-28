import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import type { MediaDarshanOverviewConfig } from "@/data/mediaDarshanContent";

export interface MediaDarshanOverviewProps {
  config: MediaDarshanOverviewConfig;
}

export function MediaDarshanOverview({ config }: MediaDarshanOverviewProps) {
  const primaryCard = config.cards[2] ?? config.cards[0];
  const secondaryCard = config.cards[1];

  return (
    <section
      id={config.id}
      className="border-b border-border-subtle bg-bg-primary pt-12 pb-14 sm:pt-16 sm:pb-18 lg:pt-20 lg:pb-22"
    >
      <Container className="space-y-12 lg:space-y-16">
        {/* Asymmetric Sanctuary Split Hero */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="space-y-6 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-px w-8 shrink-0 bg-accent"
              />
              <p className="text-[11px] font-medium tracking-[0.2em] text-accent-hover uppercase sm:text-xs">
                {config.eyebrow}
              </p>
            </div>

            <h1 className="font-serif text-[38px] leading-[1.08] font-normal tracking-[-0.015em] text-text-primary sm:text-[48px] lg:text-[56px]">
              {config.title}
            </h1>

            {config.subtitle ? (
              <p className="max-w-xl text-[15px] leading-[1.78] text-text-secondary sm:text-base lg:text-[17px]">
                {config.subtitle}
              </p>
            ) : null}

            {primaryCard ? (
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Button href={primaryCard.href} variant="primary">
                  {primaryCard.title}
                </Button>
                {secondaryCard ? (
                  <Button href={secondaryCard.href} variant="secondary">
                    {secondaryCard.title}
                  </Button>
                ) : null}
              </div>
            ) : null}
          </Reveal>

          <Reveal delayMs={90} className="lg:col-span-6">
            <div className="border border-border-subtle bg-bg-secondary/50 p-2.5 sm:p-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-subtle bg-bg-secondary">
                <Image
                  src="/images/banners/hero-banner.jpg"
                  alt="Sacred Maa Kali deity adorned with red hibiscus garlands and gold ornaments"
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  className="object-cover object-right"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg-primary/30 via-transparent to-transparent"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Balanced 4-Column Sanctuary Navigation Ledger */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-8 border-t border-border-subtle pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {config.cards.map((card, index) => (
            <Reveal key={card.id} delayMs={index * 45}>
              <a
                href={card.href}
                className="group flex h-full flex-col justify-between border-l border-border-subtle pl-4 transition-colors duration-200 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none"
              >
                <div className="space-y-1.5">
                  <span className="block text-[11px] font-medium tracking-[0.18em] text-accent-hover tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-serif text-[22px] leading-snug font-normal text-text-primary transition-colors duration-200 group-hover:text-accent-hover motion-reduce:transition-none">
                    {card.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-text-secondary sm:text-sm">
                    {card.description}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-text-primary uppercase transition-colors duration-200 group-hover:text-accent-hover motion-reduce:transition-none">
                  <span>{card.ctaLabel}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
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
