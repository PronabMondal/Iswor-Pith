import type { Metadata } from "next";
import { LocalizedSubpage } from "@/components/layout/LocalizedSubpage";

export const metadata: Metadata = {
  title: "Media & Darshan",
};

export default function MediaDarshanPage() {
  return <LocalizedSubpage titleKey="mediaDarshanTitle" />;
}
