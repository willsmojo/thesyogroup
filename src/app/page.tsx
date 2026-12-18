import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import OperatingModelDiagram from "@/components/OperatingModelDiagram";
import { getPlaybook } from "@/data/playbooks";
import { SITE } from "@/lib/site";

const METRICS = [
  { value: "21+ yrs", label: "Enterprise IT leadership" },
  { value: "200 to 2,000+", label: "Employees scaled" },
  {
    value: (
      <>
        4 mergers +{" "}
        <span className="whitespace-nowrap">3-way split</span>
      </>
    ),
    label: "Executed",
  },
  { value: "15 global hubs", label: "Supported" },
  { value: "2,500+", label: "Endpoints migrated in ~2.5 months" },
];

const SPECIALTIES = [
  {
    title: "M&A IT Integration & Carve-Outs",
    problem: "Deals close faster than systems can follow.",
    points: [
      "Day 1 shared domain via Quest Power365",
      "Full tenant consolidation in 90 days",
      "Repeatable due-diligence checklist",
    ],
  },
  {
    title: "Identity & Lifecycle Automation",
    problem:
      "Manual onboarding and offboarding leave access gaps and audit findings.",
    points: [
      "Okta SSO, SCIM and Workflows",
      "Tied to HRIS tools like HiBob and Greenhouse",
      "Audit-ready onboarding and offboarding",
    ],
  },
  {
    title: "Multi-Entity Operating Model & Spend",
    problem: "Each entity buys and runs IT its own way, and costs drift.",
    points: [
      "\u201CCore + Extension\u201D framework",
      "MSP governance",
      "SaaS renewal tracking 60 to 90 days ahead",
      "Hardware leasing",
    ],
  },
  {
    title: "Change Management & Adoption",
    problem: "The technology lands, but people do not follow.",
    points: [
      "ADKAR",
      "Pilot-first waves",
      "Executive champions",
      "Reversible rollbacks",
    ],
  },
];

const TEASERS = ["ma-office-integration", "executive-it-takeover"]
  .map((slug) => getPlaybook(slug))
  .filter((playbook) => playbook !== undefined);

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section>
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Fractional CIO &amp; IT Advisory
          </p>
          <h1 className="max-w-3xl">
            M&amp;A and portfolio IT leadership for firms of 200 to 2,000
            people.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            <span className="font-medium text-ink">{SITE.tagline}</span> Calm
            execution across integrations, carve-outs, identity and
            multi-entity operations.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/playbooks"
              className="inline-flex w-full items-center justify-center sm:w-auto rounded-sm bg-accent px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              Review 90-Day Playbooks
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center sm:w-auto rounded-sm border border-accent px-5 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent-soft"
            >
              Book an Intro Call
            </Link>
          </div>
        </div>
      </section>

      {/* Proof strip */}
      <section className="hairline-y bg-surface" aria-label="Track record">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-line lg:grid-cols-5">
          {METRICS.map((metric, index) => (
            <div
              key={metric.label}
              className={`flex flex-col-reverse justify-end bg-surface px-6 py-8 ${
                index === METRICS.length - 1
                  ? "col-span-2 lg:col-span-1"
                  : ""
              }`}
            >
              <dt className="mt-2 text-sm text-muted">{metric.label}</dt>
              <dd className="font-serif text-2xl font-medium leading-tight text-ink">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Core specialties */}
      <section>
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Core specialties
          </p>
          <h2 className="max-w-2xl">Where the work is concentrated</h2>
          <ul className="mt-10 grid gap-px bg-line hairline md:grid-cols-2">
            {SPECIALTIES.map((item) => (
              <li key={item.title} className="bg-bg p-8">
                <h3>{item.title}</h3>
                <p className="mt-3 text-muted">{item.problem}</p>
                <ul className="mt-5 space-y-2 text-sm text-ink">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[0.6em] h-px w-3 shrink-0 bg-accent"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Core + Extension */}
      <section className="hairline-y bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Operating model
          </p>
          <h2 className="max-w-2xl">Core + Extension</h2>
          <p className="mt-4 max-w-2xl text-muted">
            A small internal core owns accountability and identity. Specialist
            partners extend it where depth or round-the-clock coverage is
            needed.
          </p>
          <div className="mt-10">
            <OperatingModelDiagram />
          </div>
        </div>
      </section>

      {/* Playbook teasers */}
      <section>
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-accent">
                Playbooks
              </p>
              <h2>Start with a 90-day playbook</h2>
            </div>
            <Link
              href="/playbooks"
              className="text-sm font-medium text-accent underline underline-offset-4"
            >
              All playbooks
            </Link>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {TEASERS.map((playbook) => (
              <li key={playbook.slug}>
                <Link
                  href={`/playbooks/${playbook.slug}`}
                  className="hairline group flex h-full flex-col justify-between gap-6 bg-bg p-6 transition-colors hover:bg-surface md:flex-row md:items-center"
                >
                  <div>
                    <h3>{playbook.shortTitle}</h3>
                    <p className="mt-2 text-muted">{playbook.summary}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-xl text-accent transition-transform group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Start with the 90-day assessment."
        body="A fixed-fee review of your IT environment that ends in a prioritized roadmap. A short intro call is the first step."
      />
    </>
  );
}
