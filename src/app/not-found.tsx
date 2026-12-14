"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedBundle } from "@/data/i18n";

export default function NotFound() {
  const { locale } = useLanguage();
  const { subpages } = getLocalizedBundle(locale);

  return (
    <Container as="section" className="py-24">
      <div className="space-y-4">
        <h1 className="font-serif text-3xl font-normal tracking-tight text-text-primary sm:text-4xl">
          {subpages.notFoundTitle}
        </h1>
        <p className="text-base text-text-secondary">
          {subpages.notFoundMessage}
        </p>
        <div>
          <Button href="/" variant="primary">
            {subpages.notFoundCta}
          </Button>
        </div>
      </div>
    </Container>
  );
}
