import PageIntro from "@/components/PageIntro";
import { PRINCIPLES } from "@/data/about";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description: `William Lee leads ${SITE.brandName}: 21+ years of enterprise IT leadership across communications, advisory and marketing holding companies.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title="William Lee">
        <p>Principal, {SITE.brandName}.</p>
      </PageIntro>

      {/* Opening narrative */}
      <section>
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="max-w-3xl space-y-5 text-lg text-ink">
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

      {/* Operating principles (the footer supplies the closing hairline) */}
      <section className="hairline-t bg-surface">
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
    </>
  );
}
