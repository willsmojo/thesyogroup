import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About William Lee and ${SITE.brandName}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title="William Lee">
        <p>
          Principal of {SITE.brandName}, with 21+ years of enterprise IT
          leadership across global communications, advisory and marketing
          holding companies.
        </p>
      </PageIntro>

      <section>
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-muted">Placeholder: full biography to follow.</p>
        </div>
      </section>
    </>
  );
}
