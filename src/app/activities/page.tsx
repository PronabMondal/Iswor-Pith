import type { Metadata } from "next";
import { ActivitiesCTA } from "@/components/activities/ActivitiesCTA";
import { ActivitiesGallery } from "@/components/activities/ActivitiesGallery";
import { ActivitiesHero } from "@/components/activities/ActivitiesHero";
import { InitiativeOverview } from "@/components/activities/InitiativeOverview";
import { InitiativeSection } from "@/components/activities/InitiativeSection";
import { ACTIVITIES_PAGE_CONTENT } from "@/data/activitiesContent";

export const metadata: Metadata = {
  title: {
    absolute: "Activities | ISWR Foundation",
  },
  description:
    "Explore the six initiatives of ISWR Foundation: Ashram, Education, Seva, Publishing, Satsang, and Youth. Discover our activities and journey.",
};

export default function ActivitiesPage() {
  const { hero, overview, initiatives, gallery, cta } = ACTIVITIES_PAGE_CONTENT;

  return (
    <>
      {/* 1. Introduction – Our Activities */}
      <ActivitiesHero
        id={hero.id}
        label={hero.label}
        title={hero.title}
        tagline={hero.tagline}
        image={hero.image}
      />

      {/* 2. Explore Activities – Our Six Initiatives */}
      <InitiativeOverview
        id={overview.id}
        label={overview.label}
        title={overview.title}
        exploreLabel={overview.exploreLabel}
        items={initiatives}
      />

      {/* 3–8. Detailed Initiative Sections: Ashram, Education, Seva, Publishing, Satsang, Youth */}
      {initiatives.map((item, index) => (
        <InitiativeSection
          key={item.id}
          item={item}
          reverseLayout={index % 2 === 1}
          alternateBackground={index % 2 === 1}
        />
      ))}

      {/* 9. Our Journey – Activities Gallery */}
      <ActivitiesGallery
        id={gallery.id}
        label={gallery.label}
        title={gallery.title}
        subtitle={gallery.subtitle}
        items={gallery.items}
      />

      {/* 10. Be a Part of Our Journey – Final CTA */}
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
