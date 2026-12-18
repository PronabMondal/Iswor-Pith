import type { Metadata } from "next";
import { AboutUsPageClient } from "@/components/about/AboutUsPageClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover ISWR Foundation — Inner Spirituality and Wisdom Organisation, Founder-Chairman Swami Iswaranand Prabhuji Maharaj, and a philosophy uniting Advaita Realisation, Gaudiya Bhakti, and compassionate service.",
};

export default function AboutUsPage() {
  return <AboutUsPageClient />;
}
