import type { DocumentElement } from "@keystatic/core";
import {
  DocumentRenderer,
  type DocumentRendererProps,
} from "@keystatic/core/renderer";

const RENDERERS: DocumentRendererProps["renderers"] = {
  inline: {
    link: ({ children, href }) => {
      const isExternal = href.startsWith("http");
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-text-primary underline decoration-accent/70 underline-offset-4 transition-colors hover:text-accent-hover"
        >
          {children}
        </a>
      );
    },
    bold: ({ children }) => (
      <strong className="font-semibold text-text-primary">{children}</strong>
    ),
    italic: ({ children }) => <em className="italic">{children}</em>,
  },
  block: {
    heading: ({ level, children }) => {
      if (level === 1 || level === 2) {
        return (
          <h2 className="mt-10 mb-4 font-serif text-[28px] leading-snug font-normal text-text-primary sm:text-[34px]">
            {children}
          </h2>
        );
      }
      if (level === 3) {
        return (
          <h3 className="mt-8 mb-3 font-serif text-[22px] leading-snug font-normal text-text-primary sm:text-[26px]">
            {children}
          </h3>
        );
      }
      return (
        <h4 className="mt-6 mb-2 font-serif text-xl font-normal text-text-primary">
          {children}
        </h4>
      );
    },
    paragraph: ({ children }) => (
      <p className="mb-6 text-[16px] leading-[1.85] text-text-secondary sm:text-[17px]">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 border-l-2 border-accent bg-bg-secondary/50 px-6 py-4 font-serif italic text-[20px] leading-relaxed text-text-primary sm:text-[22px]">
        {children}
      </blockquote>
    ),
    divider: () => (
      <hr className="my-10 border-0 border-t border-border-subtle" />
    ),
    list: ({ type, children }) =>
      type === "ordered" ? (
        <ol className="my-6 list-decimal space-y-2.5 pl-6 text-[16px] leading-[1.8] text-text-secondary sm:text-[17px]">
          {children}
        </ol>
      ) : (
        <ul className="my-6 list-disc space-y-2.5 pl-6 text-[16px] leading-[1.8] text-text-secondary sm:text-[17px]">
          {children}
        </ul>
      ),
    image: ({ src, alt, title }) => (
      <figure className="my-8 space-y-2.5">
        <div className="overflow-hidden border border-border-subtle bg-bg-secondary/40">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className="h-auto w-full object-cover"
          />
        </div>
        {title ? (
          <figcaption className="text-xs tracking-wide text-text-secondary">
            {title}
          </figcaption>
        ) : null}
      </figure>
    ),
  },
};

export interface BlogPostRendererProps {
  document: DocumentElement[];
}

export function BlogPostRenderer({ document }: BlogPostRendererProps) {
  return (
    <div className="max-w-none">
      <DocumentRenderer document={document} renderers={RENDERERS} />
    </div>
  );
}
