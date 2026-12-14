import type { CoreValueId } from "@/data/aboutContent";

export interface CoreValueIconProps {
  id: CoreValueId;
  className?: string;
}

export function CoreValueIcon({ id, className }: CoreValueIconProps) {
  const commonProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className,
  };

  switch (id) {
    case "spirituality":
      // Minimal lotus bloom
      return (
        <svg {...commonProps}>
          <path d="M12 4c2.2 2.8 2.8 5.6 2.2 8.2-.7 1.4-1.5 2.4-2.2 3.1-.7-.7-1.5-1.7-2.2-3.1C9.2 9.6 9.8 6.8 12 4Z" />
          <path d="M12 15.3c-2.6-.3-5-1.8-6.4-4.3 2.5-.5 4.8.2 6.4 1.9" />
          <path d="M12 15.3c2.6-.3 5-1.8 6.4-4.3-2.5-.5-4.8.2-6.4 1.9" />
          <path d="M4.5 16.5c2.2 2 4.8 2.9 7.5 2.9s5.3-.9 7.5-2.9" />
        </svg>
      );
    case "peace":
      // Minimal olive branch / serene leaf sprig
      return (
        <svg {...commonProps}>
          <path d="M5 19c4.5-3.8 9-8.3 13-14" />
          <path d="M9.5 14.5c-2.5-.2-4-1.6-4.2-3.8 2.2-.2 3.8 1.2 4.2 3.8Z" />
          <path d="M13.5 10.5c-2.4-.2-3.8-1.5-4-3.6 2.1-.2 3.6 1.1 4 3.6Z" />
          <path d="M14 14.2c2.4.2 4-1.1 4.4-3.3-2.2-.3-3.9 1-4.4 3.3Z" />
          <path d="M10.2 17.5c2.2.3 3.7-.7 4.2-2.7-2-.4-3.7.7-4.2 2.7Z" />
        </svg>
      );
    case "faith":
      // Minimal sacred diya / lamp flame
      return (
        <svg {...commonProps}>
          <path d="M12 3.5c1.6 1.8 2.2 3.2 1.6 4.6-.4.8-1 1.3-1.6 1.4-.6-.1-1.2-.6-1.6-1.4-.6-1.4 0-2.8 1.6-4.6Z" />
          <path d="M4.5 13h15c-.8 3.6-3.7 6-7.5 6s-6.7-2.4-7.5-6Z" />
          <path d="M8.5 19h7" />
        </svg>
      );
    case "trust":
      // Minimal shield with steady checkmark
      return (
        <svg {...commonProps}>
          <path d="M12 3.5 5.5 6.2v5.4c0 4.3 2.8 7.8 6.5 8.9 3.7-1.1 6.5-4.6 6.5-8.9V6.2L12 3.5Z" />
          <path d="m9.2 12 1.9 1.9 3.8-3.8" />
        </svg>
      );
    case "tradition":
      // Minimal classical temple pillar
      return (
        <svg {...commonProps}>
          <path d="M5 6h14" />
          <path d="M6.5 8.5h11" />
          <path d="M8.5 8.5v9" />
          <path d="M12 8.5v9" />
          <path d="M15.5 8.5v9" />
          <path d="M6.5 17.5h11" />
          <path d="M4.5 20h15" />
        </svg>
      );
    case "elegance":
      // Minimal balanced diamond star
      return (
        <svg {...commonProps}>
          <path d="M12 3.5 14.8 9.2 20.5 12l-5.7 2.8L12 20.5l-2.8-5.7L3.5 12l5.7-2.8L12 3.5Z" />
          <circle cx="12" cy="12" r="1.5" />
        </svg>
      );
    case "warmth":
      // Minimal rising sun over horizon
      return (
        <svg {...commonProps}>
          <path d="M4 16.5h16" />
          <path d="M7 16.5a5 5 0 0 1 10 0" />
          <path d="M12 6.5v2.2" />
          <path d="m6.7 9 1.5 1.5" />
          <path d="m17.3 9-1.5 1.5" />
          <path d="M4.2 13.5h2.1" />
          <path d="M17.7 13.5h2.1" />
          <path d="M7.5 19.5h9" />
        </svg>
      );
    case "service":
      // Minimal offering / serving hands
      return (
        <svg {...commonProps}>
          <path d="M4 14.5h4.5l3 2.2c.8.6 1.9.6 2.7 0l4.3-2.9a1.4 1.4 0 0 1 1.7.2c.5.5.4 1.3-.2 1.8l-5.1 3.7a3.2 3.2 0 0 1-3.7 0l-2.7-1.8H4" />
          <path d="M12 4.5c1.5 1.6 2.1 3.1 1.6 4.4-.3.8-.9 1.3-1.6 1.5-.7-.2-1.3-.7-1.6-1.5-.5-1.3.1-2.8 1.6-4.4Z" />
        </svg>
      );
  }
}
