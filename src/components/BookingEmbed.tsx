"use client";

import { useState } from "react";

type BookingProvider = "calendly" | "cal" | "link";

type BookingEmbedProps = {
  /** Scheduling page URL. Leave empty to show the email fallback. */
  url: string;
  provider: BookingProvider;
  email: string;
  brandName: string;
  /** Host of this site, passed to Calendly as embed_domain. */
  embedDomain: string;
};

const CARD = "hairline bg-surface p-6 md:p-8";

/** Returns a safe https URL (or localhost for local testing), else null. */
function parseBookingUrl(raw: string): URL | null {
  const value = raw.trim();
  if (!value) return null;
  try {
    const parsed = new URL(value);
    const local = parsed.hostname === "localhost";
    if (parsed.protocol !== "https:" && !(local && parsed.protocol === "http:")) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function embedSrc(
  url: URL,
  provider: BookingProvider,
  embedDomain: string,
): string {
  const src = new URL(url.href);
  if (provider === "calendly") {
    src.searchParams.set("embed_domain", embedDomain);
    src.searchParams.set("embed_type", "Inline");
    src.searchParams.set("hide_gdpr_banner", "1");
  }
  return src.href;
}

export default function BookingEmbed({
  url,
  provider,
  email,
  brandName,
  embedDomain,
}: BookingEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const parsed = parseBookingUrl(url);

  // No usable scheduling link: be direct and offer email instead.
  if (!parsed) {
    const subject = "Intro call request";
    const body = [
      "Hi Will,",
      "",
      "I would like to schedule a 30-minute intro call.",
      "",
      "Firm and size:",
      "What I would like to discuss:",
      "Preferred days and times:",
    ].join("\n");
    const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    return (
      <div className={CARD}>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          Schedule
        </p>
        <h2 className="mt-2 text-2xl">Request a 30-minute intro call</h2>
        <p className="mt-3 text-muted">
          Online scheduling is not open yet. Email me with a few times that
          work and I will confirm one.
        </p>
        <a
          href={mailto}
          className="mt-6 inline-flex items-center rounded-sm bg-accent px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
        >
          Email to schedule
        </a>
        <p className="mt-4 text-sm text-muted">
          Or write directly to{" "}
          <a href={`mailto:${email}`} className="underline underline-offset-4">
            {email}
          </a>
          .
        </p>
      </div>
    );
  }

  const opener = (
    <a
      href={parsed.href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sm font-medium text-accent underline underline-offset-4"
    >
      Open scheduler in a new tab
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );

  // Plain links cannot be embedded reliably, so link out.
  if (provider === "link") {
    return (
      <div className={CARD}>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          Schedule
        </p>
        <h2 className="mt-2 text-2xl">Book a 30-minute intro call</h2>
        <p className="mt-3 text-muted">
          Pick a time that works on the scheduling page.
        </p>
        <a
          href={parsed.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center rounded-sm bg-accent px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
        >
          Open scheduler
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    );
  }

  return (
    <div className={CARD}>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-2xl">Book a 30-minute intro call</h2>
        {opener}
      </div>

      <div className="relative mt-6 hairline bg-bg">
        {!loaded && (
          <p
            className="absolute inset-0 flex items-center justify-center text-sm text-muted"
            role="status"
          >
            Loading scheduler&hellip;
          </p>
        )}
        <iframe
          src={embedSrc(parsed, provider, embedDomain)}
          title={`Schedule an intro call with ${brandName}`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className="relative block min-h-[680px] w-full border-0"
        />
      </div>
    </div>
  );
}
