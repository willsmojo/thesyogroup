export type Playbook = {
  slug: string;
  title: string;
  summary: string;
};

// Stub playbook index. Replace with real content as playbooks are written.
export const PLAYBOOKS: Playbook[] = [
  {
    slug: "ma-it-integration",
    title: "M&A IT integration and separations",
    summary: "Placeholder: how technology integration and separations are sequenced.",
  },
  {
    slug: "identity-lifecycle-automation",
    title: "Identity and lifecycle automation",
    summary: "Placeholder: HRIS-driven joiner, mover and leaver automation.",
  },
  {
    slug: "core-plus-extension",
    title: "Core + Extension operating model",
    summary: "Placeholder: multi-entity IT operating model, MSP strategy and SaaS spend.",
  },
  {
    slug: "phased-change-management",
    title: "Phased change management and adoption",
    summary: "Placeholder: ADKAR-based rollout and adoption planning.",
  },
];

export function getPlaybook(slug: string): Playbook | undefined {
  return PLAYBOOKS.find((playbook) => playbook.slug === slug);
}
