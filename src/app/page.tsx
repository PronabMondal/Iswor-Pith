import { AboutSection } from "@/components/home/AboutSection";
import { ActivitiesSection } from "@/components/home/ActivitiesSection";
import { DonationSection } from "@/components/home/DonationSection";
import { EventsSection } from "@/components/home/EventsSection";
import { HeroSection } from "@/components/home/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { MediaDarshanSection } from "@/components/home/MediaDarshanSection";
import { WorkAreasSection } from "@/components/home/WorkAreasSection";
import { HOME_SECTIONS } from "@/data/siteContent";

export default function HomePage() {
  return (
    <>
      <HeroSection
        id={HOME_SECTIONS.hero.id}
        label={HOME_SECTIONS.hero.label}
        title={HOME_SECTIONS.hero.title}
        description={HOME_SECTIONS.hero.description}
        ctaLabel={HOME_SECTIONS.hero.ctaLabel}
        ctaHref={HOME_SECTIONS.hero.ctaHref}
        image={HOME_SECTIONS.hero.image}
      />
      <IntroSection
        id={HOME_SECTIONS.intro.id}
        eyebrow={HOME_SECTIONS.intro.eyebrow}
        title={HOME_SECTIONS.intro.title}
        description={HOME_SECTIONS.intro.description}
        ctaLabel={HOME_SECTIONS.intro.ctaLabel}
        ctaHref={HOME_SECTIONS.intro.ctaHref}
      />
      <WorkAreasSection
        id={HOME_SECTIONS.workAreas.id}
        eyebrow={HOME_SECTIONS.workAreas.eyebrow}
        title={HOME_SECTIONS.workAreas.title}
        subtitle={HOME_SECTIONS.workAreas.subtitle}
        items={HOME_SECTIONS.workAreas.items}
      />
      <AboutSection
        id={HOME_SECTIONS.about.id}
        eyebrow={HOME_SECTIONS.about.eyebrow}
        title={HOME_SECTIONS.about.title}
        paragraphs={HOME_SECTIONS.about.paragraphs}
        ctaLabel={HOME_SECTIONS.about.ctaLabel}
        ctaHref={HOME_SECTIONS.about.ctaHref}
        image={HOME_SECTIONS.about.image}
        placeholderNote={HOME_SECTIONS.about.placeholderNote}
      />
      <ActivitiesSection
        id={HOME_SECTIONS.activities.id}
        eyebrow={HOME_SECTIONS.activities.eyebrow}
        title={HOME_SECTIONS.activities.title}
        subtitle={HOME_SECTIONS.activities.subtitle}
        ctaLabel={HOME_SECTIONS.activities.ctaLabel}
        ctaHref={HOME_SECTIONS.activities.ctaHref}
        items={HOME_SECTIONS.activities.items}
      />
      <EventsSection
        id={HOME_SECTIONS.events.id}
        eyebrow={HOME_SECTIONS.events.eyebrow}
        title={HOME_SECTIONS.events.title}
        subtitle={HOME_SECTIONS.events.subtitle}
        ctaLabel={HOME_SECTIONS.events.ctaLabel}
        ctaHref={HOME_SECTIONS.events.ctaHref}
        hideWhenEmpty={HOME_SECTIONS.events.hideWhenEmpty}
        emptyStateMessage={HOME_SECTIONS.events.emptyStateMessage}
        items={HOME_SECTIONS.events.items}
      />
      <MediaDarshanSection
        id={HOME_SECTIONS.mediaDarshan.id}
        eyebrow={HOME_SECTIONS.mediaDarshan.eyebrow}
        title={HOME_SECTIONS.mediaDarshan.title}
        subtitle={HOME_SECTIONS.mediaDarshan.subtitle}
        ctaLabel={HOME_SECTIONS.mediaDarshan.ctaLabel}
        ctaHref={HOME_SECTIONS.mediaDarshan.ctaHref}
        items={HOME_SECTIONS.mediaDarshan.items}
      />
      <DonationSection
        id={HOME_SECTIONS.donation.id}
        eyebrow={HOME_SECTIONS.donation.eyebrow}
        title={HOME_SECTIONS.donation.title}
        description={HOME_SECTIONS.donation.description}
        ctaLabel={HOME_SECTIONS.donation.ctaLabel}
        ctaHref={HOME_SECTIONS.donation.ctaHref}
      />
    </>
  );
}
