import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Book a call with ${SITE.brandName}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Contact" title="Book a call">
        <p>Start with a short conversation about what you are working on.</p>
      </PageIntro>

      <section>
        <div className="mx-auto max-w-6xl px-6 py-16">
          {SITE.bookingUrl ? (
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-sm bg-accent px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              Schedule a call
            </a>
          ) : (
            <p className="text-muted">
              Online scheduling is coming soon. In the meantime, reach out
              directly.
            </p>
          )}

          <dl className="mt-10 max-w-md space-y-4 text-sm">
            <div className="hairline-b pb-4">
              <dt className="text-muted">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </dd>
            </div>
            <div className="hairline-b pb-4">
              <dt className="text-muted">Phone</dt>
              <dd className="mt-1">
                <a href={`tel:${SITE.phone.replace(/-/g, "")}`}>{SITE.phone}</a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">LinkedIn</dt>
              <dd className="mt-1">
                <a
                  href={SITE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  William Lee
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
