export type Service = {
  slug: string;
  title: string;
  /** Short label shown above the title, e.g. "Entry Point". */
  tag: string;
  /** Pricing model and typical duration. */
  engagement: string;
  problem: string;
  solution: string;
  result: string;
  /** Optional positioning note shown beneath the engagement line. */
  note?: string;
  entry?: boolean;
};

export const SERVICES: Service[] = [
  {
    slug: "90-day-it-assessment",
    title: "90-Day IT Assessment & Roadmap",
    tag: "Entry Point",
    engagement: "Fixed fee, 6 to 12 weeks",
    entry: true,
    problem:
      "Leadership lacks an independent view of what IT costs, where it is exposed and what to fix first.",
    solution:
      "A structured review of identity, infrastructure, vendors, spend and resilience, built on interviews across the business.",
    result:
      "A prioritized roadmap with owners, costs and sequencing that your team can execute.",
  },
  {
    slug: "ma-it-due-diligence-integration",
    title: "M&A IT Due Diligence & Integration Lead",
    tag: "Deal Work",
    engagement: "Per deal, 3 to 9 months",
    problem:
      "Deal timelines move faster than IT planning, so risk and cost surface after close.",
    solution:
      "IT findings before signing, then a phased integration led from Day 1: shared domain, tenant consolidation and cutover.",
    result:
      "One operating environment, a clean close and a checklist that carries over to the next deal.",
  },
  {
    slug: "identity-lifecycle-foundation",
    title: "Identity & Lifecycle Foundation",
    tag: "Foundation",
    engagement: "Fixed scope, ~3 to 6 months",
    problem:
      "Access is granted by hand, removed late and difficult to evidence at audit time.",
    solution:
      "Okta SSO, SCIM provisioning and Workflows driven by the HRIS, so joiner, mover and leaver events change access automatically.",
    result:
      "Consistent onboarding and offboarding with audit-ready evidence.",
  },
  {
    slug: "portfolio-operating-model-msp-strategy",
    title: "Portfolio IT Operating Model & MSP Strategy",
    tag: "Ongoing",
    engagement: "Ongoing retainer across entities",
    problem:
      "Each entity runs its own vendors and tools, so spend grows and standards drift apart.",
    solution:
      "A Core + Extension model: internal accountability for the service desk and identity, specialist MSPs under governed contracts and SaaS renewals tracked 60 to 90 days ahead.",
    result:
      "Fewer vendors, clearer accountability and spend decisions made before renewal dates.",
  },
  {
    slug: "ai-policy-pilot-adoption",
    title: "AI Policy, Pilot & Adoption Program",
    tag: "Add-On",
    engagement: "Fixed-scope add-on",
    note: "Positioned after foundational governance is in place.",
    problem:
      "Staff already use AI tools without guidance, data rules or an approved list.",
    solution:
      "An acceptable-use policy, an approved tool list and a scoped pilot rolled out in ADKAR-based waves.",
    result:
      "Clear guardrails and measured adoption, built on identity and data controls already in place.",
  },
];

export type Capability = {
  title: string;
  body: string;
};

export const SUPPORTING_CAPABILITIES: Capability[] = [
  {
    title: "BCP/DR Programs",
    body: "Business impact analysis, replication and annual tabletops.",
  },
  {
    title: "Audit & Compliance Readiness",
    body: "SOX, SOC 2, Vanta and NIST CSF 2.0 evidence cadence.",
  },
];

export const PARTNER_DOMAINS: string[] = [
  "Owning a vCISO security program",
  "Regulated healthcare compliance (HIPAA/HITRUST)",
  "Hands-on firewall administration",
  "Deep DevOps/IaC cloud engineering",
];
