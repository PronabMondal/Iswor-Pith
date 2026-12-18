import type { Metadata } from "next";
import { EventsPageClient } from "@/components/events/EventsPageClient";

export const metadata: Metadata = {
  title: {
    absolute: "Events | ISWR Foundation",
  },
  description:
    "Discover spiritual gatherings, meditation retreats, wisdom discourses, seva initiatives, and community experiences at ISWR Foundation.",
};

export default function EventsPage() {
  return <EventsPageClient />;
}
