import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "text";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  children: ReactNode;
  variant?: ButtonVariant;
  href?: string;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-text-primary hover:bg-accent-hover px-6 py-3 rounded-sm",
  secondary:
    "border border-border-subtle bg-surface-white/85 text-text-primary hover:bg-bg-secondary hover:border-accent px-6 py-3 rounded-sm",
  text: "text-text-primary underline-offset-4 hover:text-accent-hover hover:underline px-1 py-1",
};

export function Button({
  children,
  variant = "primary",
  href,
  className,
  type = "button",
  ...rest
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center text-sm font-medium tracking-wide transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none",
    VARIANT_CLASSES[variant],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
