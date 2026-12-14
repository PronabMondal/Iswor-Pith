"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedBundle } from "@/data/i18n";
import type { SubpageLabels } from "@/data/i18nTypes";

export type SubpageTitleKey = Extract<
  keyof SubpageLabels,
  | "activitiesTitle"
  | "eventsTitle"
  | "mediaDarshanTitle"
  | "donateTitle"
  | "contactTitle"
>;

export function LocalizedSubpage({ titleKey }: { titleKey: SubpageTitleKey }) {
  const { locale } = useLanguage();
  const { subpages } = getLocalizedBundle(locale);

  return (
    <Container as="section" className="py-16">
      <SectionHeading as="h1" title={subpages[titleKey]} />
    </Container>
  );
}
