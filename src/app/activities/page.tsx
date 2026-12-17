import type { Metadata } from "next";
import { ActivitiesPageClient } from "@/components/activities/ActivitiesPageClient";

export const metadata: Metadata = {
  title: {
    absolute: "Activities | ISWR Foundation",
  },
  description:
    "Explore the six initiatives of ISWR Foundation: Ashram, Education, Seva, Publishing, Satsang, and Youth. Discover our activities and journey.",
};

export default function ActivitiesPage() {
  return <ActivitiesPageClient />;
}
