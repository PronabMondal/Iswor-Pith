import type { Metadata } from "next";
import { MediaDarshanPageClient } from "@/components/media-darshan/MediaDarshanPageClient";

export const metadata: Metadata = {
  title: {
    absolute: "Media & Darshan | ISWR Foundation",
  },
  description:
    "Stay connected with ISWR Foundation through daily puja schedule information, live darshan updates, daily darshan, photo gallery, spiritual wisdom, and ashram photo tour.",
};

export default function MediaDarshanPage() {
  return <MediaDarshanPageClient />;
}
