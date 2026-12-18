import { Container } from "@/components/ui/Container";
import type {
  ExperienceCategory,
  ExperienceCategoryId,
} from "@/data/eventsContent";
import { cn } from "@/lib/utils";

export interface ExperienceFiltersProps {
  id?: string;
  eyebrow: string;
  title: string;
  categories: readonly ExperienceCategory[];
  activeCategory: ExperienceCategoryId;
  onSelectCategory: (categoryId: ExperienceCategoryId) => void;
}

export function ExperienceFilters({
  id = "explore-by-experience",
  eyebrow,
  title,
  categories,
  activeCategory,
  onSelectCategory,
}: ExperienceFiltersProps) {
  return (
    <section
      id={id}
      className="border-b border-border-subtle bg-bg-secondary/55 py-10 sm:py-12"
    >
      <Container className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-px w-6 shrink-0 bg-accent"
              />
              <p className="text-[11px] font-medium tracking-[0.2em] text-text-secondary uppercase sm:text-xs">
                {eyebrow}
              </p>
            </div>
            <h2 className="font-serif text-[30px] leading-tight font-normal text-text-primary sm:text-[36px]">
              {title}
            </h2>
          </div>
        </div>

        {/* Horizontal scroll strip on mobile, clean wrap on tablet/desktop */}
        <div
          role="group"
          aria-label={title}
          className="-mx-5 flex items-center gap-2.5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {categories.map((category) => {
            const isSelected = category.id === activeCategory;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectCategory(category.id)}
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-sm border px-4 py-2.5 text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-sm motion-reduce:transition-none",
                  isSelected
                    ? "border-accent bg-accent text-text-primary"
                    : "border-border-subtle bg-surface-white text-text-secondary hover:border-accent hover:text-text-primary"
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
