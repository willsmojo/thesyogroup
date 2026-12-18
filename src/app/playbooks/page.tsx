import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { PLAYBOOKS } from "@/lib/playbooks";

export const metadata: Metadata = {
  title: "Playbooks",
  description: "Practical playbooks from the Syo Group.",
};

export default function PlaybooksPage() {
  return (
    <>
      <PageIntro eyebrow="Playbooks" title="Playbooks">
        <p>Placeholder: written playbooks will be published here.</p>
      </PageIntro>

      <section>
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ul className="hairline-t">
            {PLAYBOOKS.map((playbook) => (
              <li key={playbook.slug} className="hairline-b">
                <Link
                  href={`/playbooks/${playbook.slug}`}
                  className="block py-6 transition-colors hover:bg-surface/60"
                >
                  <h3>{playbook.title}</h3>
                  <p className="mt-2 text-muted">{playbook.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
