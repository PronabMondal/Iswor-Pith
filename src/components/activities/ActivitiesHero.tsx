import { Container } from "@/components/ui/Container";
import type { InitiativeItem } from "@/data/activitiesContent";

export interface ActivitiesHeroProps {
  id?: string;
  label: string;
  title: string;
  tagline: string;
  initiatives: readonly InitiativeItem[];
}

export function ActivitiesHero({
  id = "activities-introduction",
  label,
  title,
  tagline,
  initiatives,
}: ActivitiesHeroProps) {
  return (
    <section
      id={id}
      className="border-b border-border-subtle bg-bg-primary py-14 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          {/* Editorial page header */}
          <div className="space-y-5 lg:col-span-7 lg:space-y-6 animate-[fade-up_600ms_ease-out_both] motion-reduce:animate-none">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-px w-8 shrink-0 bg-accent"
              />
              <p className="text-[11px] font-medium tracking-[0.2em] text-text-secondary uppercase sm:text-xs">
                {label}
              </p>
            </div>

            <h1 className="font-serif text-[40px] leading-[1.06] font-normal tracking-[-0.015em] text-text-primary sm:text-[52px] md:text-[58px] lg:text-[68px]">
              {title}
            </h1>

            <p className="max-w-xl border-l-2 border-accent pl-4 font-serif text-[21px] leading-snug text-text-primary/85 sm:text-[25px] lg:text-[27px]">
              {tagline}
            </p>
          </div>

          {/* Quick jump-index for the 6 initiatives */}
          <nav
            aria-label="Initiatives index"
            className="lg:col-span-5 animate-[fade-up_650ms_ease-out_both] motion-reduce:animate-none"
          >
            <ul className="grid grid-cols-2 gap-x-6 border-t border-border-subtle sm:grid-cols-3 lg:grid-cols-2">
              {initiatives.map((item, index) => (
                <li
                  key={item.id}
                  className="border-b border-border-subtle transition-colors duration-200 hover:border-accent motion-reduce:transition-none"
                >
                  <a
                    href={item.href}
                    className="group flex items-center justify-between gap-2 py-3 text-sm text-text-secondary transition-colors duration-200 hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
                  >
                    <span className="flex items-baseline gap-2.5">
                      <span className="text-[11px] font-medium tracking-[0.16em] text-accent-hover tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-lg text-text-primary transition-colors group-hover:text-accent-hover">
                        {item.title}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-xs text-text-secondary/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent-hover motion-reduce:transition-none"
                    >
                      &rarr;
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </section>
  );
}
