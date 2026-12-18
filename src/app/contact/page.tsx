import BookingEmbed from "@/components/BookingEmbed";
import PageIntro from "@/components/PageIntro";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Book a 30-minute intro call with ${SITE.brandName}, or reach out directly by email, phone or LinkedIn.`,
  path: "/contact",
});

const EXPECT = [
  {
    title: "Current state and friction points",
    body: "Where IT stands today and what is slowing the business down.",
  },
  {
    title: "Scope fit",
    body: "Whether an assessment, a deal engagement or a specific program matches your need.",
  },
  {
    title: "Next-step recommendation",
    body: "A clear view of what to do next.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Contact" title="Start with a 30-minute intro call.">
        <p>
          A short, direct conversation about what you are working on and
          whether I can help.
        </p>
      </PageIntro>

      <section>
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          {/* Left: direct contact and expectations */}
          <div>
            <h2 className="text-2xl">Reach me directly</h2>
            <dl className="mt-6 space-y-4 text-sm">
              <div className="hairline-b pb-4">
                <dt className="text-muted">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </dd>
              </div>
              <div className="hairline-b pb-4">
                <dt className="text-muted">Phone</dt>
                <dd className="mt-1">
                  <a href={`tel:${SITE.phone.replace(/-/g, "")}`}>
                    {SITE.phone}
                  </a>
                </dd>
              </div>
              <div className="hairline-b pb-4">
                <dt className="text-muted">LinkedIn</dt>
                <dd className="mt-1">
                  <a
                    href={SITE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    William Lee
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted">Typical response</dt>
                <dd className="mt-1">Within one business day.</dd>
              </div>
            </dl>

            <h2 className="mt-12 text-2xl">What to expect on the call</h2>
            <ol className="mt-6 space-y-5">
              {EXPECT.map((item, index) => (
                <li key={item.title} className="flex gap-4">
                  <span className="font-serif text-xl text-accent">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-ink">{item.title}</p>
                    <p className="mt-1 text-sm text-muted">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right: scheduling */}
          <div>
            <BookingEmbed
              url={SITE.bookingUrl}
              provider={SITE.bookingProvider}
              email={SITE.email}
              brandName={SITE.brandName}
              embedDomain={SITE.domain.toLowerCase()}
            />
          </div>
        </div>
      </section>
    </>
  );
}
