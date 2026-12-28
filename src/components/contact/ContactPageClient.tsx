"use client";

import { ContactExperience } from "@/components/contact/ContactExperience";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT_PAGE_CONTENT } from "@/data/contactContent";
import { getLocalizedBundle } from "@/data/i18n";

export function ContactPageClient() {
  const { locale } = useLanguage();
  const contact = getLocalizedBundle(locale)?.contact ?? CONTACT_PAGE_CONTENT;

  return <ContactExperience content={contact} />;
}
