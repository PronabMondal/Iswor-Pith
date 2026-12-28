"use client";

import { ActivitiesCTA } from "@/components/activities/ActivitiesCTA";
import { DailyPujaSection } from "@/components/media-darshan/DailyPujaSection";
import { DailyWisdomSection } from "@/components/media-darshan/DailyWisdomSection";
import { LiveDarshanSection } from "@/components/media-darshan/LiveDarshanSection";
import { MediaDarshanOverview } from "@/components/media-darshan/MediaDarshanOverview";
import { MediaGallerySection } from "@/components/media-darshan/MediaGallerySection";
import { TodaysDarshanSection } from "@/components/media-darshan/TodaysDarshanSection";
import { VirtualAshramSection } from "@/components/media-darshan/VirtualAshramSection";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedBundle } from "@/data/i18n";

export function MediaDarshanPageClient() {
  const { locale } = useLanguage();
  const {
    overview,
    dailyPuja,
    liveDarshan,
    todaysDarshan,
    photoGallery,
    dailyWisdom,
    virtualAshram,
    cta,
  } = getLocalizedBundle(locale).mediaDarshan;

  return (
    <>
      <MediaDarshanOverview config={overview} />
      <DailyPujaSection config={dailyPuja} />
      <LiveDarshanSection config={liveDarshan} />
      <TodaysDarshanSection config={todaysDarshan} />
      <MediaGallerySection config={photoGallery} />
      <DailyWisdomSection config={dailyWisdom} />
      <VirtualAshramSection
        config={virtualAshram}
        tourItems={photoGallery.items}
        lightboxLabels={{
          closeLabel: photoGallery.closeLabel,
          prevLabel: photoGallery.prevLabel,
          nextLabel: photoGallery.nextLabel,
          shareLabel: photoGallery.shareLabel,
          copiedLabel: photoGallery.copiedLabel,
          downloadLabel: photoGallery.downloadLabel,
        }}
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

