import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerElement = "div" | "section" | "header" | "footer" | "main";

export interface ContainerProps {
  children: ReactNode;
  as?: ContainerElement;
  className?: string;
}

export function Container({
  children,
  as: Component = "div",
  className,
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12",
        className
      )}
    >
      {children}
    </Component>
  );
}
