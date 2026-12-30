"use client";

import { AboutSection } from "@/components/home/AboutSection";
import { ActivitiesSection } from "@/components/home/ActivitiesSection";
import { BlogPreviewSection } from "@/components/home/BlogPreviewSection";
import { DonationSection } from "@/components/home/DonationSection";
import { EventsSection } from "@/components/home/EventsSection";
import { HeroSection } from "@/components/home/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { MediaDarshanSection } from "@/components/home/MediaDarshanSection";
import { WorkAreasSection } from "@/components/home/WorkAreasSection";
import { YouTubeVideosSection } from "@/components/home/YouTubeVideosSection";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedBundle } from "@/data/i18n";
import type { BlogPostSummary } from "@/lib/blog";

export interface HomePageClientProps {
  latestPosts?: readonly BlogPostSummary[];
}

export function HomePageClient({ latestPosts = [] }: HomePageClientProps) {
  const { locale } = useLanguage();
  const {
    hero,
    intro,
    workAreas,
    about,
    activities,
    events,
    mediaDarshan,
    blogPreview,
    donation,
    youtubeVideos,
  } = getLocalizedBundle(locale).home;

  return (
    <>
      <HeroSection
        id={hero.id}
        label={hero.label}
        title={hero.title}
        description={hero.description}
        ctaLabel={hero.ctaLabel}
        ctaHref={hero.ctaHref}
        image={hero.image}
        images={hero.images}
      />
      <IntroSection
        id={intro.id}
        eyebrow={intro.eyebrow}
        title={intro.title}
        description={intro.description}
        ctaLabel={intro.ctaLabel}
        ctaHref={intro.ctaHref}
      />
      <WorkAreasSection
        id={workAreas.id}
        eyebrow={workAreas.eyebrow}
        title={workAreas.title}
        subtitle={workAreas.subtitle}
        items={workAreas.items}
      />
      <AboutSection
        id={about.id}
        eyebrow={about.eyebrow}
        title={about.title}
        paragraphs={about.paragraphs}
        ctaLabel={about.ctaLabel}
        ctaHref={about.ctaHref}
        image={about.image}
        placeholderNote={about.placeholderNote}
      />
      <ActivitiesSection
        id={activities.id}
        eyebrow={activities.eyebrow}
        title={activities.title}
        subtitle={activities.subtitle}
        ctaLabel={activities.ctaLabel}
        ctaHref={activities.ctaHref}
        items={activities.items}
      />
      <EventsSection
        id={events.id}
        eyebrow={events.eyebrow}
        title={events.title}
        subtitle={events.subtitle}
        ctaLabel={events.ctaLabel}
        ctaHref={events.ctaHref}
        hideWhenEmpty={events.hideWhenEmpty}
        emptyStateMessage={events.emptyStateMessage}
        items={events.items}
      />
      <MediaDarshanSection
        id={mediaDarshan.id}
        eyebrow={mediaDarshan.eyebrow}
        title={mediaDarshan.title}
        subtitle={mediaDarshan.subtitle}
        ctaLabel={mediaDarshan.ctaLabel}
        ctaHref={mediaDarshan.ctaHref}
        items={mediaDarshan.items}
      />
      <BlogPreviewSection
        id={blogPreview.id}
        eyebrow={blogPreview.eyebrow}
        title={blogPreview.title}
        subtitle={blogPreview.subtitle}
        ctaLabel={blogPreview.ctaLabel}
        readArticleLabel={blogPreview.readArticleLabel}
        minReadSuffix={blogPreview.minReadSuffix}
        emptyMessage={blogPreview.emptyMessage}
        hideWhenEmpty={blogPreview.hideWhenEmpty}
        posts={latestPosts}
      />
      <DonationSection
        id={donation.id}
        eyebrow={donation.eyebrow}
        title={donation.title}
        description={donation.description}
        ctaLabel={donation.ctaLabel}
        ctaHref={donation.ctaHref}
      />
      <YouTubeVideosSection
        id={youtubeVideos.id}
        eyebrow={youtubeVideos.eyebrow}
        title={youtubeVideos.title}
        subtitle={youtubeVideos.subtitle}
        channelUrl={youtubeVideos.channelUrl}
        channelCtaLabel={youtubeVideos.channelCtaLabel}
        latestBadgeLabel={youtubeVideos.latestBadgeLabel}
        watchLabel={youtubeVideos.watchLabel}
        emptyStateMessage={youtubeVideos.emptyStateMessage}
        videos={youtubeVideos.videos}
      />
    </>
  );
}
