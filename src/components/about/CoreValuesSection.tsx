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
      className="border-t border-border-subtle bg-bg-secondary py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionHeading eyebrow={eyebrow} title={title} />
          </Reveal>

          <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {items.map((item, index) => (
              <li
                key={item.id}
                className="border-t border-border-subtle transition-colors duration-200 hover:border-accent motion-reduce:transition-none"
              >
                <Reveal delayMs={index * 50}>
                  <div className="group flex items-center justify-between gap-4 py-5 sm:py-6">
                    <div className="flex items-baseline gap-4">
                      <span className="text-[11px] font-medium tracking-[0.18em] text-accent-hover tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-serif text-[23px] font-normal tracking-wide text-text-primary transition-colors duration-200 group-hover:text-accent-hover sm:text-[26px] motion-reduce:transition-none">
                        {item.label}
                      </h3>
                    </div>
                    <CoreValueIcon
                      id={item.id}
                      className="h-4 w-4 shrink-0 text-text-secondary/70 transition-colors duration-200 group-hover:text-accent motion-reduce:transition-none"
                    />
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
