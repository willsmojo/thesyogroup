import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import ServiceCard from "@/components/ServiceCard";
import { pageMetadata } from "@/lib/metadata";
import {
  PARTNER_DOMAINS,
  SERVICES,
  SUPPORTING_CAPABILITIES,
} from "@/data/services";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Fixed-scope and retainer engagements for M&A integration, identity automation and multi-entity IT operating models.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro eyebrow="Services" title="Engagements built around a clear outcome.">
        <p>
          Each engagement starts with the business problem and ends with a
          result you can verify. Most clients begin with the 90-day assessment.
        </p>
      </PageIntro>

      {/* Service cards */}
      <section>
        <div className="mx-auto max-w-6xl space-y-6 px-6 py-16 md:py-20">
          {SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      {/* Supporting capabilities */}
      <section className="hairline-y bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2>Supporting capabilities</h2>
          <ul className="mt-8 grid gap-px bg-line hairline md:grid-cols-2">
            {SUPPORTING_CAPABILITIES.map((item) => (
              <li key={item.title} className="bg-surface p-6">
                <h3>{item.title}</h3>
                <p className="mt-2 text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Where I partner */}
      <section>
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="hairline p-8 md:p-10">
            <h2>Where I partner</h2>
            <p className="mt-4 max-w-2xl text-muted">
              Some domains need a dedicated specialist. I scope them with you
              and bring in trusted partners rather than deliver them directly.
            </p>
            <ul className="mt-8 grid gap-x-10 gap-y-3 md:grid-cols-2">
              {PARTNER_DOMAINS.map((domain) => (
                <li key={domain} className="hairline-b pb-3 text-ink">
                  {domain}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure where to start?"
        body="The 90-day assessment is the entry point. It shows what to fix first and what can wait."
      />
    </>
  );
}
