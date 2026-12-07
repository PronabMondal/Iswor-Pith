import { CoreValueIcon } from "@/components/about/CoreValueIcon";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CoreValueItem } from "@/data/aboutContent";

export interface CoreValuesSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  items: readonly CoreValueItem[];
}

export function CoreValuesSection({
  id = "core-values",
  eyebrow,
  title,
  items,
}: CoreValuesSectionProps) {
  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-bg-secondary/50 py-16 sm:py-20 lg:py-24"
    >
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} align="center" />
        </Reveal>

        {/* 2 columns on mobile, 3 on tablet, 4 + 3 centered on desktop */}
        <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-4 sm:gap-5 lg:gap-6">
          {items.map((item, index) => (
            <li
              key={item.id}
              className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.834rem)] lg:w-[calc(25%-1.125rem)]"
            >
              <Reveal delayMs={index * 60} className="h-full">
                <div className="group flex h-full flex-col items-center justify-center border border-border-subtle bg-surface-white px-4 py-7 text-center transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_6px_18px_-12px_rgba(41,40,32,0.2)] sm:px-6 sm:py-8 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-accent/35 bg-bg-secondary/55 text-accent transition-colors duration-200 group-hover:border-accent group-hover:bg-accent/10 motion-reduce:transition-none">
                    <CoreValueIcon id={item.id} className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl font-normal tracking-wide text-text-primary sm:text-[22px]">
                    {item.label}
                  </h3>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
