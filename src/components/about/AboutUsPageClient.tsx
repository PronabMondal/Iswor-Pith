"use client";

import { AboutHeroSection } from "@/components/about/AboutHeroSection";
import { CoreValuesSection } from "@/components/about/CoreValuesSection";
import { FoundationIntroSection } from "@/components/about/FoundationIntroSection";
import { FounderSection } from "@/components/about/FounderSection";
import { PhilosophySection } from "@/components/about/PhilosophySection";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedBundle } from "@/data/i18n";

export function AboutUsPageClient() {
  const { locale } = useLanguage();
  const { hero, intro, coreValues, founder, philosophy } =
    getLocalizedBundle(locale).about;

  return (
    <>
      <AboutHeroSection
        id={hero.id}
        label={hero.label}
        title={hero.title}
        description={hero.description}
        ctaLabel={hero.ctaLabel}
        ctaHref={hero.ctaHref}
        image={hero.image}
      />

      <FoundationIntroSection
        id={intro.id}
        eyebrow={intro.eyebrow}
        title={intro.title}
        tagline={intro.tagline}
        paragraphs={intro.paragraphs}
        closingQuote={intro.closingQuote}
      />

      <CoreValuesSection
        id={coreValues.id}
        eyebrow={coreValues.eyebrow}
        title={coreValues.title}
        items={coreValues.items}
      />

      <FounderSection
        id={founder.id}
        eyebrow={founder.eyebrow}
        title={founder.title}
        name={founder.name}
        designation={founder.designation}
        image={founder.image}
        placeholderNote={founder.placeholderNote}
        bioParagraphs={founder.bioParagraphs}
        expertiseHeading={founder.expertiseHeading}
        expertiseAreas={founder.expertiseAreas}
        closingParagraphs={founder.closingParagraphs}
      />

      <PhilosophySection
        id={philosophy.id}
        eyebrow={philosophy.eyebrow}
        title={philosophy.title}
        subheading={philosophy.subheading}
        paragraphs={philosophy.paragraphs}
        closingQuote={philosophy.closingQuote}
      />
    </>
  );
}
