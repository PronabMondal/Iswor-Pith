"use client";

import { Container } from "@/components/ui/Container";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedBundle } from "@/data/i18n";

export default function Loading() {
  const { locale } = useLanguage();
  const { subpages } = getLocalizedBundle(locale);

  return (
    <Container as="section" className="py-16">
      <p className="text-sm text-text-secondary">{subpages.loadingText}</p>
    </Container>
  );
}
