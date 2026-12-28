"use client";

import Link from "next/link";
import { useState } from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import {
  CONTACT_PAGE_CONTENT,
  type ContactPageContent,
} from "@/data/contactContent";
import { cn } from "@/lib/utils";

export interface ContactExperienceProps {
  content: ContactPageContent;
}

export function ContactExperience({ content }: ContactExperienceProps) {
  const { hero, concierge, directory } = content ?? CONTACT_PAGE_CONTENT;
  const heroImage = hero.image ?? CONTACT_PAGE_CONTENT.hero.image;
  const [selectedId, setSelectedId] = useState(
    concierge.purposes[0]?.id ?? "satsang"
  );
  const [copied, setCopied] = useState(false);

  const activePurpose =
    concierge.purposes.find((p) => p.id === selectedId) ?? concierge.purposes[0];

  const hasEmail = Boolean(concierge.officialEmail);
  const mailtoHref =
    hasEmail && activePurpose
      ? `mailto:${concierge.officialEmail}?subject=${encodeURIComponent(
          `${activePurpose.subjectPrefix} Inquiry for ISWOR Foundation`
        )}`
      : null;

  const handleCopyEmail = async () => {
    if (!concierge.officialEmail) {
      return;
    }
    try {
      await navigator.clipboard.writeText(concierge.officialEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Band 1: Full-Width Architectural Hero matching Landing Page */}
      <HeroSection
        id={hero.id}
        label={hero.eyebrow}
        title={hero.title}
        description={hero.subtitle}
        ctaLabel={concierge.sendEmailLabel}
        ctaHref={`#${concierge.id}`}
        image={heroImage}
      />

      {/* Band 2: Dark Charcoal Inbox Concierge + 3-Column Sanctuary Directory */}
      <section
        id={concierge.id}
        className="scroll-mt-24 bg-bg-secondary py-14 sm:py-20 lg:py-24"
      >
        <Container className="space-y-14 lg:space-y-18">
          <Reveal>
            <div className="bg-text-primary px-6 py-10 text-bg-primary sm:px-12 sm:py-14 lg:px-16 lg:py-16">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
                {/* Left: Heading & Interactive Purpose Selector */}
                <div className="space-y-6 lg:col-span-6">
                  <div className="space-y-3">
                    <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">
                      {concierge.eyebrow}
                    </p>
                    <h2 className="font-serif text-3xl leading-tight font-normal text-bg-primary sm:text-4xl lg:text-[42px]">
                      {concierge.title}
                    </h2>
                    <p className="max-w-md text-sm leading-relaxed text-bg-primary/75 sm:text-[15px]">
                      {concierge.subtitle}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-[10px] font-medium tracking-[0.2em] text-bg-primary/60 uppercase">
                      {concierge.topicPrompt}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {concierge.purposes.map((purpose) => {
                        const isSelected = purpose.id === activePurpose?.id;
                        return (
                          <button
                            key={purpose.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setSelectedId(purpose.id)}
                            className={cn(
                              "border px-3.5 py-2 text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-[13px] motion-reduce:transition-none",
                              isSelected
                                ? "border-accent bg-accent text-text-primary"
                                : "border-bg-primary/20 bg-transparent text-bg-primary/80 hover:border-accent/60 hover:text-bg-primary"
                            )}
                          >
                            {purpose.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right: Selected Purpose Detail & Direct Inbox Action */}
                <div className="border-t border-bg-primary/15 pt-8 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14">
                  {activePurpose ? (
                    <div className="space-y-6">
                      <div className="space-y-2.5">
                        <span className="inline-block text-[11px] font-medium tracking-[0.18em] text-accent uppercase">
                          {activePurpose.responseNote}
                        </span>
                        <p className="font-serif text-2xl leading-snug font-normal text-bg-primary sm:text-[26px]">
                          {activePurpose.guidance}
                        </p>
                      </div>

                      <div className="border-y border-bg-primary/15 py-4">
                        <p className="font-mono text-xs tracking-wide text-bg-primary/85 sm:text-sm">
                          {hasEmail
                            ? concierge.officialEmail
                            : concierge.emailFallbackDisplay}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {mailtoHref ? (
                          <Link
                            href={mailtoHref}
                            className="inline-flex items-center justify-center bg-accent px-7 py-3 text-xs font-medium tracking-[0.14em] text-text-primary uppercase transition-colors duration-200 hover:bg-bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
                          >
                            {concierge.sendEmailLabel} &rarr;
                          </Link>
                        ) : null}

                        {hasEmail ? (
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="inline-flex items-center border border-bg-primary/25 px-5 py-3 text-xs font-medium tracking-[0.14em] text-bg-primary uppercase transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
                          >
                            {copied
                              ? concierge.copiedEmailLabel
                              : concierge.copyEmailLabel}
                          </button>
                        ) : null}
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Clean 3-Column Sanctuary Directory */}
          <div
            id={directory.id}
            className="grid grid-cols-1 gap-10 border-t border-border-subtle pt-12 md:grid-cols-3 md:gap-0"
          >
            {directory.columns.map((column, index) => (
              <Reveal
                key={column.id}
                delayMs={index * 60}
                className={cn(
                  "space-y-2.5",
                  index > 0 && "md:border-l md:border-border-subtle md:pl-10",
                  index < directory.columns.length - 1 && "md:pr-10"
                )}
              >
                <p className="text-[11px] font-medium tracking-[0.18em] text-accent-hover uppercase tabular-nums">
                  {column.number} / {column.label}
                </p>
                <h3 className="font-serif text-[26px] leading-snug font-normal text-text-primary">
                  {column.primary}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {column.secondary}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
