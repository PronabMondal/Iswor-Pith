"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import type {
  EventItem,
  EventRegistrationModalConfig,
} from "@/data/eventsContent";

export interface EventRegistrationModalProps {
  isOpen: boolean;
  event: EventItem | null;
  config: EventRegistrationModalConfig;
  onClose: () => void;
}

export function EventRegistrationModal({
  isOpen,
  event,
  config,
  onClose,
}: EventRegistrationModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [mode, setMode] = useState(config.modeOptions[0] ?? "In-Person");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setSubmitted(false);
    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const headingTitle = event
    ? `${config.titlePrefix} ${event.title}`
    : config.notifyTitle;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setNotes("");
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-registration-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-text-primary/75 p-4 backdrop-blur-xs sm:p-6"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-lg border border-border-subtle bg-bg-primary p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
          <div className="space-y-1">
            <h2
              id="event-registration-heading"
              className="font-serif text-2xl font-normal text-text-primary sm:text-[28px]"
            >
              {headingTitle}
            </h2>
            {event ? (
              <p className="text-xs font-medium tracking-wide text-accent-hover uppercase">
                {event.dateBadge} &bull; {event.modeLabel}
              </p>
            ) : null}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={resetAndClose}
            aria-label={config.closeAriaLabel}
            className="border border-border-subtle bg-surface-white px-2.5 py-1 text-xs font-medium text-text-secondary transition-colors hover:border-accent hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            &times;
          </button>
        </div>

        {submitted ? (
          <div className="space-y-5 pt-6">
            <div className="border-l-2 border-accent bg-bg-secondary/60 p-4">
              <h3 className="font-serif text-xl font-normal text-text-primary">
                {config.successTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                {config.successMessage}
              </p>
            </div>
            <div className="flex justify-end">
              <Button variant="primary" onClick={resetAndClose}>
                {config.doneLabel}
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-5">
            <p className="text-sm leading-relaxed text-text-secondary">
              {config.subtitle}
            </p>

            <div className="space-y-1.5">
              <label
                htmlFor="reg-full-name"
                className="block text-xs font-medium tracking-wide text-text-primary uppercase"
              >
                {config.fullNameLabel}
              </label>
              <input
                id="reg-full-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border border-border-subtle bg-surface-white px-3.5 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="reg-email"
                  className="block text-xs font-medium tracking-wide text-text-primary uppercase"
                >
                  {config.emailLabel}
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-border-subtle bg-surface-white px-3.5 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="reg-phone"
                  className="block text-xs font-medium tracking-wide text-text-primary uppercase"
                >
                  {config.phoneLabel}
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-border-subtle bg-surface-white px-3.5 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="reg-mode"
                className="block text-xs font-medium tracking-wide text-text-primary uppercase"
              >
                {config.modeLabel}
              </label>
              <select
                id="reg-mode"
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="w-full border border-border-subtle bg-surface-white px-3.5 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none"
              >
                {config.modeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="reg-notes"
                className="block text-xs font-medium tracking-wide text-text-primary uppercase"
              >
                {config.notesLabel}
              </label>
              <textarea
                id="reg-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full border border-border-subtle bg-surface-white px-3.5 py-2 text-sm text-text-primary focus:border-accent focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button variant="secondary" onClick={resetAndClose}>
                {config.cancelLabel}
              </Button>
              <Button type="submit" variant="primary">
                {config.submitLabel}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
