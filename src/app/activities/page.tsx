import type { Metadata } from "next";
import { LocalizedSubpage } from "@/components/layout/LocalizedSubpage";

export const metadata: Metadata = {
  title: "Activities",
};

export default function ActivitiesPage() {
  return <LocalizedSubpage titleKey="activitiesTitle" />;
}
