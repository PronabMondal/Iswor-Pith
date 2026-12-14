import type { Metadata } from "next";
import { LocalizedSubpage } from "@/components/layout/LocalizedSubpage";

export const metadata: Metadata = {
  title: "Events",
};

export default function EventsPage() {
  return <LocalizedSubpage titleKey="eventsTitle" />;
}
