"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  DEFAULT_REVEAL_PRESET,
  type RevealDirection,
} from "@/styles/animations";

export interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delayMs?: number;
  className?: string;
}

const HIDDEN_OFFSET_CLASSES: Record<RevealDirection, string> = {
  up: "translate-y-3",
  down: "-translate-y-3",
  left: "translate-x-3",
  right: "-translate-x-3",
  none: "",
};

export function Reveal({
  children,
  direction = "up",
  delayMs = DEFAULT_REVEAL_PRESET.delayMs,
  className,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={direction}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={cn(
        "transition-all duration-600 ease-out motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none",
        isVisible
          ? "opacity-100 translate-x-0 translate-y-0"
          : cn("opacity-0", HIDDEN_OFFSET_CLASSES[direction]),
        className
      )}
    >
      {children}
    </div>
  );
}
