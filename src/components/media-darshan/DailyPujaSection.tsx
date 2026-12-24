"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { DailyPujaSectionConfig } from "@/data/mediaDarshanContent";
import { cn } from "@/lib/utils";

export interface DailyPujaSectionProps {
  config: DailyPujaSectionConfig;
}

export function DailyPujaSection({ config }: DailyPujaSectionProps) {
  const [scheduleOpen, setScheduleOpen] = useState(false);

  return (
    <section
      id={config.id}
      className="scroll-mt-24 border-t border-border-subtle bg-bg-secondary py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Image — Left */}
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-border-subtle bg-bg-primary shadow-sm sm:aspect-[5/5] lg:aspect-[4/5]">
              <Image
                src={config.image.src}
                alt={config.image.alt}
                fill
                sizes="(max-width: 1023px) 100vw, 48vw"
                className={cn(
                  "object-cover",
                  config.imageClassName ?? "object-center"
                )}
              />
            </div>
          </Reveal>

          {/* Content — Right */}
          <Reveal delayMs={80} className="space-y-6 lg:col-span-6">
            <SectionHeading
              eyebrow={config.eyebrow}
              title={config.title}
              subtitle={config.description}
            />

            <div className="space-y-3 pt-1">
              <p className="text-[11px] font-medium tracking-[0.18em] text-text-secondary uppercase sm:text-xs">
                {config.activitiesHeading}
              </p>

              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {config.activities.map((activity) => (
                  <li
                    key={activity}
                    className="flex items-center gap-3 rounded-md border border-border-subtle bg-bg-primary/85 px-4 py-3 text-[15px] text-text-primary"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <Button
                variant="primary"
                onClick={() => setScheduleOpen((open) => !open)}
                aria-expanded={scheduleOpen}
                aria-controls={`${config.id}-timings`}
              >
                {scheduleOpen ? config.closeScheduleLabel : `${config.ctaLabel} →`}
              </Button>
            </div>

            {scheduleOpen ? (
              <div
                id={`${config.id}-timings`}
                className="rounded-lg border border-border-subtle bg-bg-primary p-5 sm:p-6"
              >
                <h3 className="font-serif text-xl font-medium text-text-primary">
                  {config.scheduleNoticeTitle}
                </h3>

                {config.confirmedTimings.length > 0 ? (
                  <dl className="mt-4 divide-y divide-border-subtle">
                    {config.confirmedTimings.map((entry) => (
                      <div
                        key={entry.id}
                        className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <dt className="text-[15px] font-medium text-text-primary">
                            {entry.name}
                          </dt>
                          {entry.notes ? (
                            <dd className="text-xs text-text-secondary">
                              {entry.notes}
                            </dd>
                          ) : null}
                        </div>
                        <dd className="text-sm font-medium text-accent-hover">
                          {entry.confirmedTime}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {config.scheduleNoticeEmpty}
                  </p>
                )}
              </div>
            ) : null}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

