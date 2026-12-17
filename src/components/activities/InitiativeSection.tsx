import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { InitiativeItem } from "@/data/activitiesContent";
import { cn } from "@/lib/utils";

export type InitiativeLayoutVariant = "split" | "wide-feature" | "editorial-diptych";

export interface InitiativeSectionProps {
  item: InitiativeItem;
  layoutVariant: InitiativeLayoutVariant;
  reverseLayout?: boolean;
  alternateBackground: boolean;
}

export function InitiativeSection({
  item,
  layoutVariant,
  reverseLayout = false,
  alternateBackground,
}: InitiativeSectionProps) {
  const sectionClass = cn(
    "scroll-mt-24 border-t border-border-subtle py-16 sm:py-20 lg:py-28",
    alternateBackground ? "bg-bg-secondary" : "bg-bg-primary"
  );

  if (layoutVariant === "wide-feature") {
    return (
      <section id={item.id} className={sectionClass}>
        <Container className="space-y-12 lg:space-y-14">
          <Reveal>
            <MediaFrame
              image={item.primaryImage}
              placeholderNote={item.primaryPlaceholderNote}
              aspectRatio="21/9"
              sizes="100vw"
              className="hidden sm:block"
            />
            <MediaFrame
              image={item.primaryImage}
              placeholderNote={item.primaryPlaceholderNote}
              aspectRatio="16/10"
              sizes="100vw"
              className="sm:hidden"
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
            <Reveal className="space-y-5 lg:col-span-5">
              <SectionHeading eyebrow={item.sectionLabel} title={item.title} />
              <p className="font-serif text-[21px] leading-relaxed font-normal text-text-primary/90 sm:text-[24px]">
                {item.introText}
              </p>
            </Reveal>

            <Reveal delayMs={80} className="space-y-8 lg:col-span-7">
              <div className="space-y-4">
                {item.detailParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[15px] leading-[1.8] text-text-secondary sm:text-base lg:text-[17px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {item.supportingMedia.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {item.supportingMedia.map((media) => (
                    <MediaFrame
                      key={media.id}
                      image={media.image}
                      placeholderNote={media.placeholderNote}
                      aspectRatio="4/3"
                      sizes="(max-width: 639px) 100vw, 28vw"
                    />
                  ))}
                </div>
              ) : null}
            </Reveal>
          </div>
        </Container>
      </section>
    );
  }

  if (layoutVariant === "editorial-diptych") {
    return (
      <section id={item.id} className={sectionClass}>
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
            <Reveal className="space-y-6 lg:col-span-5 lg:sticky lg:top-28">
              <SectionHeading eyebrow={item.sectionLabel} title={item.title} />

              <p className="font-serif text-[21px] leading-relaxed font-normal text-text-primary/90 sm:text-[24px]">
                {item.introText}
              </p>

              <div className="space-y-4">
                {item.detailParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[15px] leading-[1.8] text-text-secondary sm:text-base lg:text-[17px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delayMs={80} className="space-y-4 lg:col-span-7">
              <MediaFrame
                image={item.primaryImage}
                placeholderNote={item.primaryPlaceholderNote}
                aspectRatio="16/10"
                sizes="(max-width: 1023px) 100vw, 58vw"
              />
              {item.supportingMedia.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {item.supportingMedia.map((media) => (
                    <MediaFrame
                      key={media.id}
                      image={media.image}
                      placeholderNote={media.placeholderNote}
                      aspectRatio="4/3"
                      sizes="(max-width: 639px) 100vw, 28vw"
                    />
                  ))}
                </div>
              ) : null}
            </Reveal>
          </div>
        </Container>
      </section>
    );
  }

  // Default: Asymmetric 7/5 Split
  return (
    <section id={item.id} className={sectionClass}>
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal
            className={cn(
              "space-y-4 lg:col-span-7",
              reverseLayout && "lg:order-2"
            )}
          >
            <MediaFrame
              image={item.primaryImage}
              placeholderNote={item.primaryPlaceholderNote}
              aspectRatio="16/10"
              sizes="(max-width: 1023px) 100vw, 58vw"
            />

            {item.supportingMedia.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {item.supportingMedia.map((media) => (
                  <MediaFrame
                    key={media.id}
                    image={media.image}
                    placeholderNote={media.placeholderNote}
                    aspectRatio="4/3"
                    sizes="(max-width: 1023px) 50vw, 28vw"
                  />
                ))}
              </div>
            ) : null}
          </Reveal>

          <Reveal
            delayMs={80}
            className={cn(
              "space-y-6 lg:col-span-5 lg:sticky lg:top-28",
              reverseLayout && "lg:order-1"
            )}
          >
            <SectionHeading eyebrow={item.sectionLabel} title={item.title} />

            <p className="font-serif text-[21px] leading-relaxed font-normal text-text-primary/90 sm:text-[24px]">
              {item.introText}
            </p>

            <div className="space-y-4">
              {item.detailParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] leading-[1.8] text-text-secondary sm:text-base lg:text-[17px]"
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
