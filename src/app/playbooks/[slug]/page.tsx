import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import PrintButton from "@/components/PrintButton";
import {
  OfficeIntegrationBody,
  TakeoverBody,
} from "@/components/PlaybookSections";
import { PLAYBOOKS, getPlaybook } from "@/data/playbooks";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return PLAYBOOKS.map((playbook) => ({ slug: playbook.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/playbooks/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const playbook = getPlaybook(slug);
  return playbook
    ? pageMetadata({
        title: playbook.title,
        description: playbook.summary,
        path: `/playbooks/${playbook.slug}`,
      })
    : { title: "Playbook" };
}

export default async function PlaybookPage({
  params,
}: PageProps<"/playbooks/[slug]">) {
  const { slug } = await params;
  const playbook = getPlaybook(slug);
  if (!playbook) notFound();

  return (
    <article className="playbook">
      {/* Print-only masthead */}
      <p className="mx-auto hidden max-w-6xl text-xs text-muted print:block">
        {SITE.brandName} | {SITE.domain}
      </p>

      <header className="hairline-b">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20 print:px-0 print:py-4">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Playbook &middot; {playbook.duration}
          </p>
          <h1 className="max-w-3xl">{playbook.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted print:mt-3 print:text-base">
            {playbook.scenario}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 print:hidden">
            <PrintButton />
            <Link
              href="/playbooks"
              className="text-sm font-medium text-accent underline underline-offset-4"
            >
              All playbooks
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted print:hidden">
            Open to everyone. No sign-in or email required.
          </p>
        </div>
      </header>

      {/* Goal band */}
      <section className="hairline-b bg-accent-soft">
        <div className="mx-auto max-w-6xl px-6 py-8 print:px-0 print:py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Goal
          </p>
          <p className="mt-2 max-w-3xl font-serif text-xl leading-snug text-ink print:text-base">
            {playbook.goal}
          </p>
        </div>
      </section>

      {playbook.kind === "office-integration" ? (
        <OfficeIntegrationBody playbook={playbook} />
      ) : (
        <TakeoverBody playbook={playbook} />
      )}

      <div className="print:hidden">
        <CtaBand
          title="Want this run for your firm?"
          body="Start with the 90-day assessment. A short intro call is the first step."
        />
      </div>
    </article>
  );
}
