import { InitiativeCard } from "@/components/activities/InitiativeCard";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { InitiativeItem } from "@/data/activitiesContent";

export interface InitiativeOverviewProps {
  id?: string;
  label: string;
  title: string;
  exploreLabel: string;
  items: readonly InitiativeItem[];
}

export function InitiativeOverview({
  id = "explore-activities",
  label,
  title,
  exploreLabel,
  items,
}: InitiativeOverviewProps) {
  return (
    <section
      id={id}
      className="bg-bg-secondary py-16 sm:py-20 lg:py-24"
    >
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading eyebrow={label} title={title} align="center" />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {items.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 60} className="h-full">
              <InitiativeCard
                item={item}
                index={index}
                exploreLabel={exploreLabel}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
