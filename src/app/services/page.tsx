import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Core specialties and supporting offers from the Syo Group.",
};

const CORE = [
  "M&A IT integration and separations",
  "Identity and lifecycle automation (Okta, HRIS-driven JML)",
  "Multi-entity Core + Extension operating model, MSP strategy and SaaS spend",
  "Phased change management and adoption (ADKAR)",
];

const SUPPORTING = [
  "90-day IT assessment",
  "BCP/DR program",
  "Audit readiness (SOX, SOC 2, Vanta and NIST CSF 2.0)",
  "AI policy",
  "Pilot and adoption add-on",
];

export default function ServicesPage() {
  return (
    <>
      <PageIntro eyebrow="Services" title="Services">
        <p>Placeholder: detailed service pages will follow.</p>
      </PageIntro>

      <section>
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2">
          <div>
            <h2>Core specialties</h2>
            <ul className="mt-6 space-y-3 text-muted">
              {CORE.map((item) => (
                <li key={item} className="hairline-b pb-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Supporting offers</h2>
            <ul className="mt-6 space-y-3 text-muted">
              {SUPPORTING.map((item) => (
                <li key={item} className="hairline-b pb-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
