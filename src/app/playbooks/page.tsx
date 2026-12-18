import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { PLAYBOOKS } from "@/data/playbooks";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Playbooks",
  description:
    "Open, printable 90-day playbooks for post-acquisition office integration and executive infrastructure takeover.",
  path: "/playbooks",
});

export default function PlaybooksPage() {
  return (
    <>
      <PageIntro eyebrow="Playbooks" title="90-day playbooks you can use today.">
        <p>
          Two archetype playbooks, cleaned of any client detail. Every playbook is open to read, print or save as a PDF. No sign-in
          and no email required.
        </p>
      </PageIntro>

      <section>
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <ul className="grid gap-6 md:grid-cols-2">
            {PLAYBOOKS.map((playbook) => (
              <li key={playbook.slug}>
                <Link
                  href={`/playbooks/${playbook.slug}`}
                  className="hairline group flex h-full flex-col bg-bg p-8 transition-colors hover:bg-surface"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                    {playbook.duration}
                  </p>
                  <h2 className="mt-3 text-2xl">{playbook.title}</h2>
                  <p className="mt-4 text-muted">{playbook.scenario}</p>
                  <p className="mt-6 flex-1 text-sm text-ink">
                    <span className="font-medium">Goal: </span>
                    {playbook.summary}
                  </p>
                  <span className="mt-8 text-sm font-medium text-accent underline underline-offset-4 group-hover:decoration-2">
                    Read the playbook
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
