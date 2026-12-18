"use client";

import { ActivitiesCTA } from "@/components/activities/ActivitiesCTA";
import { ActivitiesGallery } from "@/components/activities/ActivitiesGallery";
import { ActivitiesHero } from "@/components/activities/ActivitiesHero";
import { InitiativeOverview } from "@/components/activities/InitiativeOverview";
import {
  InitiativeSection,
  type InitiativeLayoutVariant,
} from "@/components/activities/InitiativeSection";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedBundle } from "@/data/i18n";

const INITIATIVE_VARIANTS: readonly InitiativeLayoutVariant[] = [
  "split",
  "wide-feature",
  "editorial-diptych",
  "split",
  "wide-feature",
  "editorial-diptych",
] as const;

export function ActivitiesPageClient() {
  const { locale } = useLanguage();
  const { hero, overview, initiatives, gallery, cta } =
    getLocalizedBundle(locale).activities;

  return (
    <>
      <ActivitiesHero
        id={hero.id}
        label={hero.label}
        title={hero.title}
        tagline={hero.tagline}
        initiatives={initiatives}
      />

      <InitiativeOverview
        id={overview.id}
        label={overview.label}
        title={overview.title}
        exploreLabel={overview.exploreLabel}
        items={initiatives}
      />

      {initiatives.map((item, index) => (
        <InitiativeSection
          key={item.id}
          item={item}
          layoutVariant={INITIATIVE_VARIANTS[index % INITIATIVE_VARIANTS.length] ?? "split"}
          reverseLayout={index === 0 || index === 3}
          alternateBackground={index % 2 === 1}
        />
      ))}

      <ActivitiesGallery
        id={gallery.id}
        label={gallery.label}
        title={gallery.title}
        subtitle={gallery.subtitle}
        items={gallery.items}
      />

      <ActivitiesCTA
        id={cta.id}
        title={cta.title}
        description={cta.description}
        primaryCtaLabel={cta.primaryCtaLabel}
        primaryCtaHref={cta.primaryCtaHref}
        secondaryCtaLabel={cta.secondaryCtaLabel}
        secondaryCtaHref={cta.secondaryCtaHref}
      />
    </>
  );
}
