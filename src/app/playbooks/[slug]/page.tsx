import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageIntro from "@/components/PageIntro";
import { PLAYBOOKS, getPlaybook } from "@/lib/playbooks";

export function generateStaticParams() {
  return PLAYBOOKS.map((playbook) => ({ slug: playbook.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/playbooks/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const playbook = getPlaybook(slug);
  return playbook
    ? { title: playbook.title, description: playbook.summary }
    : { title: "Playbook" };
}

export default async function PlaybookPage({
  params,
}: PageProps<"/playbooks/[slug]">) {
  const { slug } = await params;
  const playbook = getPlaybook(slug);
  if (!playbook) notFound();

  return (
    <>
      <PageIntro eyebrow="Playbook" title={playbook.title}>
        <p>{playbook.summary}</p>
      </PageIntro>

      <section>
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-muted">
            Placeholder: Business Problem, Solution and Result will be written
            here.
          </p>
          <Link
            href="/playbooks"
            className="mt-8 inline-block text-sm font-medium text-accent underline underline-offset-4"
          >
            All playbooks
          </Link>
        </div>
      </section>
    </>
  );
}
