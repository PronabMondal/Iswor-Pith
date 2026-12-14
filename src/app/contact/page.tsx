import type { Metadata } from "next";
import { LocalizedSubpage } from "@/components/layout/LocalizedSubpage";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return <LocalizedSubpage titleKey="contactTitle" />;
}
