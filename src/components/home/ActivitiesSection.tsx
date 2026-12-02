import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ActivityPreviewItem } from "@/data/siteContent";

export interface ActivitiesSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  items?: readonly ActivityPreviewItem[];
}

export function ActivitiesSection({
  id = "activities",
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  items = [],
}: ActivitiesSectionProps) {
  const featuredItem = items.find((item) => item.featured);
  const supportingItems = featuredItem
    ? items.filter((item) => item.id !== featuredItem.id)
    : [];
  const useFeaturedLayout = Boolean(featuredItem && supportingItems.length > 0);

  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-bg-secondary py-16 sm:py-20 lg:py-24"
    >
      <Container className="space-y-12">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
            {ctaLabel && ctaHref ? (
              <Button href={ctaHref} variant="text" className="self-start md:self-auto">
                {ctaLabel} &rarr;
              </Button>
            ) : null}
          </div>
        </Reveal>

        {useFeaturedLayout && featuredItem ? (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-7">
              <article className="group space-y-5">
                <MediaFrame
                  image={featuredItem.image}
                  placeholderNote={featuredItem.placeholderNote}
                  aspectRatio="16/10"
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  hoverZoom
                />
                <div className="space-y-2.5">
                  <h3 className="font-serif text-2xl font-normal text-text-primary sm:text-3xl">
                    {featuredItem.title}
                  </h3>
                  <p className="max-w-xl text-[15px] leading-relaxed text-text-secondary sm:text-base">
                    {featuredItem.description}
                  </p>
                  <div className="pt-1">
                    <Button href={featuredItem.href} variant="text" className="px-0 text-sm">
                      {featuredItem.linkLabel} &rarr;
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>

            <div className="space-y-8 lg:col-span-5">
              {supportingItems.map((item, index) => (
                <Reveal key={item.id} delayMs={(index + 1) * 75}>
                  <article className="group grid grid-cols-1 gap-4 border-t border-border-subtle pt-6 sm:grid-cols-12 sm:items-center lg:border-t-0 lg:border-b lg:pt-0 lg:pb-6">
                    <div className="sm:col-span-5">
                      <MediaFrame
                        image={item.image}
                        placeholderNote={item.placeholderNote}
                        aspectRatio="4/3"
                        sizes="(max-width: 639px) 100vw, 220px"
                        hoverZoom
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-7">
                      <h3 className="font-serif text-xl font-normal text-text-primary">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-text-secondary">
                        {item.description}
                      </p>
                      <Button href={item.href} variant="text" className="px-0 text-sm">
                        {item.linkLabel} &rarr;
                      </Button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
            {items.map((item, index) => (
              <Reveal key={item.id} delayMs={index * 75}>
                <article className="group space-y-5">
                  <MediaFrame
                    image={item.image}
                    placeholderNote={item.placeholderNote}
                    aspectRatio="16/10"
                    sizes="(max-width: 767px) 100vw, 50vw"
                    hoverZoom
                  />
                  <div className="space-y-2.5">
                    <h3 className="font-serif text-2xl font-normal text-text-primary sm:text-[26px]">
                      {item.title}
                    </h3>
                    <p className="max-w-lg text-[15px] leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                    <div className="pt-1">
                      <Button href={item.href} variant="text" className="px-0 text-sm">
                        {item.linkLabel} &rarr;
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
