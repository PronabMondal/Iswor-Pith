import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { InitiativeItem } from "@/data/activitiesContent";
import { cn } from "@/lib/utils";

export interface InitiativeSectionProps {
  item: InitiativeItem;
  reverseLayout: boolean;
  alternateBackground: boolean;
}

export function InitiativeSection({
  item,
  reverseLayout,
  alternateBackground,
}: InitiativeSectionProps) {
  return (
    <section
      id={item.id}
      className={cn(
        "scroll-mt-24 border-t border-border-subtle py-16 sm:py-20 lg:py-28",
        alternateBackground ? "bg-bg-secondary" : "bg-bg-primary"
      )}
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Representative photograph + supporting photographs */}
          <Reveal
            className={cn(
              "space-y-4 lg:col-span-6",
              reverseLayout && "lg:order-2"
            )}
          >
            <MediaFrame
              image={item.primaryImage}
              placeholderNote={item.primaryPlaceholderNote}
              aspectRatio="4/3"
              sizes="(max-width: 1023px) 100vw, 50vw"
            />

            {item.supportingMedia.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {item.supportingMedia.map((media) => (
                  <MediaFrame
                    key={media.id}
                    image={media.image}
                    placeholderNote={media.placeholderNote}
                    aspectRatio="4/3"
                    sizes="(max-width: 1023px) 50vw, 25vw"
                  />
                ))}
              </div>
            ) : null}
          </Reveal>

          {/* Editorial introduction & detailed description area */}
          <Reveal
            delayMs={80}
            className={cn("space-y-6 lg:col-span-6", reverseLayout && "lg:order-1")}
          >
            <SectionHeading eyebrow={item.sectionLabel} title={item.title} />

            <p className="font-serif text-[21px] leading-relaxed font-normal text-text-primary/90 sm:text-[24px]">
              {item.introText}
            </p>

            <div className="space-y-4">
              {item.detailParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-xl text-[15px] leading-[1.78] text-text-secondary sm:text-base lg:text-[17px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="border-l-2 border-accent/70 bg-surface-white/70 px-4 py-3 text-xs leading-relaxed tracking-wide text-text-secondary sm:text-sm">
              {item.editableHint}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
