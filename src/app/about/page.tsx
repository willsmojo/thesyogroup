import PageIntro from "@/components/PageIntro";
import { CAREER, PRINCIPLES } from "@/data/about";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description: `William Lee leads ${SITE.brandName}: 21+ years of enterprise IT leadership across communications, advisory and marketing holding companies.`,
  path: "/about",
});

const ROWS = [
  { key: "problem", label: "Business problem" },
  { key: "solution", label: "Solution" },
  { key: "result", label: "Result" },
] as const;

const assistantHost = new URL(SITE.aiAssistantUrl).host;

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title="William Lee">
        <p>Principal, {SITE.brandName}.</p>
      </PageIntro>

      {/* Executive summary */}
      <section className="hairline-b">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:py-20">
          <h2>Executive summary</h2>
          <div className="space-y-5 text-lg text-ink">
            <p>
              I bridge strategy and hands-on IT operations for holding
              companies and professional-services firms. I can set the
              roadmap, and I can also do the work: run the service desk, lead
              the migration and stand up the identity layer.
            </p>
            <p>
              Over 21 years I have moved from help desk manager to technology
              leader, integrating acquisitions, separating brands and building
              offices across global communications, advisory and marketing
              groups.
            </p>
            <p>
              My foundation is a Computer Engineering background from NYU
              Tandon School of Engineering (Polytechnic University).
            </p>
          </div>
        </div>
      </section>

      {/* Career timeline */}
      <section>
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Career
          </p>
          <h2 className="max-w-2xl">Career timeline</h2>
          <ol className="hairline-t mt-10">
            {CAREER.map((entry) => (
              <li
                key={entry.title + entry.years}
                className="hairline-b grid gap-6 py-10 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10"
              >
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
                    {entry.years}
                  </p>
                </div>
                <div>
                  <h3>{entry.title}</h3>
                  <p className="mt-1 text-muted">{entry.org}</p>
                  <dl className="mt-6 space-y-5">
                    {ROWS.map((row) => {
                      const value = entry[row.key];
                      return (
                        <div key={row.key}>
                          <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                            {row.label}
                          </dt>
                          <dd className="mt-1 text-ink">
                            {typeof value === "string" ? (
                              value
                            ) : (
                              <ul className="space-y-1.5">
                                {value.map((item) => (
                                  <li key={item} className="flex gap-3">
                                    <span
                                      aria-hidden="true"
                                      className="mt-[0.7em] h-px w-3 shrink-0 bg-accent"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Operating principles */}
      <section className="hairline-y bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Principles
          </p>
          <h2 className="max-w-2xl">Four operating principles</h2>
          <ol className="hairline mt-10 grid gap-px bg-line md:grid-cols-2">
            {PRINCIPLES.map((principle, index) => (
              <li key={principle.title} className="bg-surface p-8">
                <span className="font-serif text-2xl text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3">{principle.title}</h3>
                <p className="mt-3 text-muted">{principle.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* AI assistant callout */}
      <section>
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="hairline flex flex-col gap-6 bg-surface p-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">
                Ask the assistant
              </p>
              <h2 className="mt-2 text-2xl">
                Questions about my background or past projects?
              </h2>
              <p className="mt-3 text-muted">
                Ask the interactive assistant at {assistantHost} about my
                experience and for examples of similar projects.
              </p>
            </div>
            <a
              href={SITE.aiAssistantUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center rounded-sm border border-accent px-5 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent-soft"
            >
              Open the assistant
              <span className="sr-only"> (opens in a new tab)</span>
              <span aria-hidden="true" className="ml-2">
                &#8599;
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
