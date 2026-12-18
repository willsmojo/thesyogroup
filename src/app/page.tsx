import Link from "next/link";
import { SITE } from "@/lib/site";

const SPECIALTIES = [
  {
    title: "M&A IT integration and separations",
    body: "Day-one readiness, integration sequencing and clean separations.",
  },
  {
    title: "Identity and lifecycle automation",
    body: "Okta and HRIS-driven joiner, mover and leaver workflows.",
  },
  {
    title: "Core + Extension operating model",
    body: "Multi-entity IT, MSP strategy and SaaS spend under one standard.",
  },
  {
    title: "Phased change management and adoption",
    body: "ADKAR-based rollouts that people actually adopt.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hairline-b">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-32">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-accent">
            {SITE.brandName}
          </p>
          <h1 className="max-w-3xl">{SITE.tagline}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            Senior technology leadership for professional-services firms and
            PE-backed or family-office holding companies, embedded alongside
            your team and accountable to your interests.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-sm bg-accent px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              Book a Call
            </Link>
            <Link
              href="/services"
              className="text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
            >
              View services
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <h2 className="max-w-2xl">Where the work is concentrated</h2>
          <ul className="mt-10 grid gap-px bg-line hairline md:grid-cols-2">
            {SPECIALTIES.map((item) => (
              <li key={item.title} className="bg-bg p-8">
                <h3>{item.title}</h3>
                <p className="mt-3 text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
