import type { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with ISWR Foundation — send correspondence, inquire about Satsang & Seva Mandal, or read visitor guidance.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
