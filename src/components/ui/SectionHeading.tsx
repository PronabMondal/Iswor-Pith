import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  titleClassName?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  as: HeadingTag = "h2",
  titleClassName,
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "space-y-4",
        isCentered && "mx-auto max-w-3xl text-center",
        className
      )}
    >
      {eyebrow ? (
        <div
          className={cn(
            "flex items-center gap-3",
            isCentered && "justify-center"
          )}
        >
          <span
            aria-hidden="true"
            className="inline-block h-px w-7 shrink-0 bg-accent"
          />
          <p className="text-[11px] font-medium tracking-[0.2em] text-text-secondary uppercase sm:text-xs">
            {eyebrow}
          </p>
        </div>
      ) : null}

      <HeadingTag
        className={cn(
          "font-serif text-[32px] leading-[1.14] font-normal tracking-[-0.01em] text-text-primary sm:text-[40px] lg:text-[46px]",
          titleClassName
        )}
      >
        {title}
      </HeadingTag>

      {subtitle ? (
        <p
          className={cn(
            "max-w-2xl text-[15px] leading-relaxed text-text-secondary sm:text-base lg:text-[17px]",
            isCentered && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
