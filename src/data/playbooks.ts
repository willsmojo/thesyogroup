export type Phase = {
  /** Date range, e.g. "Days 1 to 30". */
  range: string;
  name: string;
  bullets: string[];
  deliverable: string;
};

export type OutcomeRow = {
  area: string;
  outcome: string;
};

export type RoadmapItem = {
  window: string;
  title: string;
  detail: string;
};

/** Bars use 1-based column positions (inclusive) within the timeline columns. */
export type TimelineBar = {
  label: string;
  start: number;
  end: number;
};

export type TimelineTrack = {
  name: string;
  bars: TimelineBar[];
};

export type CadenceItem = {
  cadence: string;
  title: string;
  detail: string;
};

export type ScorecardRow = {
  area: string;
  measure: string;
  target: string;
};

type PlaybookBase = {
  slug: string;
  title: string;
  /** Short name used on cards and teasers. */
  shortTitle: string;
  summary: string;
  duration: string;
  scenario: string;
  goal: string;
};

export type OfficeIntegrationPlaybook = PlaybookBase & {
  kind: "office-integration";
  phases: Phase[];
  guardrails: string[];
  doneByDay90: OutcomeRow[];
  beyond: RoadmapItem[];
};

export type TakeoverPlaybook = PlaybookBase & {
  kind: "takeover";
  timelineColumns: string[];
  timelineNote: string;
  tracks: TimelineTrack[];
  reportingCadence: CadenceItem[];
  scorecard: ScorecardRow[];
  scorecardNote: string;
};

export type Playbook = OfficeIntegrationPlaybook | TakeoverPlaybook;

const officeIntegration: OfficeIntegrationPlaybook = {
  kind: "office-integration",
  slug: "ma-office-integration",
  title: "Post-Acquisition Office Integration: First 90 Days",
  shortTitle: "M&A Office Integration",
  summary:
    "Close urgent security gaps, set parent standards and frame a defensible platform decision without disrupting client renewal cycles.",
  duration: "90 days",
  scenario:
    "A newly acquired regional advisory or agency office is joining a parent holding group. Leadership is still evaluating whether to salvage, buy or build a replacement for the office\u2019s legacy core platform.",
  goal: "Close urgent security gaps, establish parent standards and prepare a defensible six-month platform decision without disrupting peak client renewal or enrollment cycles.",
  phases: [
    {
      range: "Days 1 to 30",
      name: "Listen and Secure",
      bullets: [
        "Meet office leaders and staff. Map client-facing workflows and the peak renewal and enrollment calendar.",
        "Inventory identities, devices, data stores and third-party vendors.",
        "Close urgent gaps quietly in the background: MFA, endpoint protection, admin accounts and backups.",
        "Open read-only access to legacy data and reporting.",
      ],
      deliverable:
        "Risk register, system inventory and a security-gap closure log.",
    },
    {
      range: "Days 31 to 60",
      name: "Align and Frame",
      bullets: [
        "Compare the legacy core platform with parent standards for identity, email, collaboration and devices.",
        "Frame the salvage, buy or build options against cost, risk and client impact.",
        "Pilot each visible change with a small group before it reaches the office.",
        "Agree cutover windows with office leadership around the client calendar.",
      ],
      deliverable:
        "Options brief with scoring criteria and a pilot results summary.",
    },
    {
      range: "Days 61 to 90",
      name: "Cut Over and Plan",
      bullets: [
        "Move the office onto parent identity, email and collaboration in waves. Pause any wave that slows the office.",
        "Stand up the read-only archive so legacy history stays searchable.",
        "Finalize the platform recommendation and sequence the six-month plan.",
        "Hand support to a named office contact and the parent service desk.",
      ],
      deliverable:
        "Six-month platform decision pack and a cutover completion report.",
    },
  ],
  guardrails: [
    "Silent background security first",
    "Pilot every visible change",
    "Protect peak revenue and renewal windows",
    "Pause any wave that slows the office",
    "Keep legacy history searchable in a read-only archive",
  ],
  doneByDay90: [
    {
      area: "Data & Reporting",
      outcome:
        "Legacy reporting preserved or reproduced. Read-only archive live and searchable.",
    },
    {
      area: "Core Platform Decision",
      outcome:
        "Salvage, buy and build options scored. Recommendation ready for the six-month decision.",
    },
    {
      area: "Client Experience",
      outcome:
        "No missed renewal or enrollment milestones. Client-facing tools unchanged or piloted first.",
    },
    {
      area: "Security & Tools",
      outcome:
        "Urgent gaps closed. Parent identity, MFA and endpoint standards in place.",
    },
    {
      area: "People & Change",
      outcome:
        "Office champions named, staff briefed and a clear support path in use.",
    },
  ],
  beyond: [
    {
      window: "Months 4 to 6",
      title: "Platform decision",
      detail: "Take the salvage, buy or build recommendation to a final decision.",
    },
    {
      window: "Months 7 to 12",
      title: "Tenant retirement",
      detail: "Migrate remaining data and retire the legacy tenant.",
    },
    {
      window: "Months 10 to 15",
      title: "Third-party vendor transition",
      detail: "Move office vendors and contracts onto parent agreements.",
    },
    {
      window: "Months 13 to 18",
      title: "HR convergence",
      detail: "Align HR systems and lifecycle workflows with the parent.",
    },
  ],
};

const executiveTakeover: TakeoverPlaybook = {
  kind: "takeover",
  slug: "executive-it-takeover",
  title: "Executive Infrastructure Takeover: First 90 Days",
  shortTitle: "Executive IT Takeover",
  summary:
    "Absorb day-to-day escalations, intake, CAB and P1 command from an executive sponsor during a 1,000-user consolidation.",
  duration: "90 days",
  scenario:
    "A fractional or interim VP of Infrastructure steps in to absorb the day-to-day load from a CIO or SVP across a multi-brand company that is consolidating roughly 1,000 users.",
  goal: "Day-to-day escalations, intake, CAB and P1 command flow through the incoming leader while the executive sponsor focuses on strategy with full visibility.",
  timelineColumns: [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "Q2+",
  ],
  timelineNote:
    "Week placement is a starting plan. It is adjusted once the Month 1 baseline is complete.",
  tracks: [
    {
      name: "Leadership Handoff",
      bars: [
        { label: "Decision limits agreed", start: 1, end: 2 },
        { label: "Weekly status live (Wk 2)", start: 2, end: 13 },
        { label: "Named deputy (Wk 4) and CAB", start: 4, end: 9 },
        { label: "Intake and P1 run solo (Wk 10)", start: 10, end: 14 },
      ],
    },
    {
      name: "Subsidiary Consolidation (~1,000 users)",
      bars: [
        { label: "Backend map", start: 1, end: 4 },
        { label: "Wave windows set", start: 4, end: 6 },
        { label: "Wave 1 by brand", start: 7, end: 10 },
        { label: "Wave 2 by brand", start: 11, end: 14 },
      ],
    },
    {
      name: "Network Stabilization",
      bars: [
        { label: "Team meet", start: 1, end: 2 },
        { label: "Site inventory and Wi-Fi baseline", start: 2, end: 6 },
        { label: "Standards", start: 6, end: 8 },
        { label: "Worst sites fixed", start: 9, end: 14 },
        { label: "Domain lead named", start: 11, end: 13 },
      ],
    },
    {
      name: "Resiliency & Spend",
      bars: [
        { label: "Spend baseline", start: 1, end: 4 },
        { label: "App resiliency tiers", start: 4, end: 8 },
        { label: "Continuity plan by tier", start: 8, end: 12 },
        { label: "KPI scorecard", start: 11, end: 14 },
      ],
    },
    {
      name: "Facilities & Office Moves",
      bars: [
        { label: "Moves list", start: 1, end: 3 },
        { label: "RACI", start: 3, end: 5 },
        { label: "Site kit and cost template", start: 5, end: 9 },
        { label: "Intake-managed pipeline", start: 9, end: 14 },
      ],
    },
  ],
  reportingCadence: [
    {
      cadence: "Weekly",
      title: "RAG status",
      detail:
        "A red, amber and green status is forwarded to the executive sponsor unchanged.",
    },
    {
      cadence: "Same day",
      title: "Decision notes",
      detail:
        "Any decision above the agreed threshold is sent to the sponsor the same day.",
    },
    {
      cadence: "As needed and monthly",
      title: "P1 and metrics",
      detail:
        "P1 paging when it happens, a root cause analysis within 5 days and monthly queue and workload metrics.",
    },
  ],
  scorecard: [
    {
      area: "Leadership Handoff",
      measure: "Intake requests triaged within target response time",
      target: "Over 90%*",
    },
    {
      area: "Leadership Handoff",
      measure: "P1 incidents with a root cause analysis delivered in 5 days",
      target: "Over 95%*",
    },
    {
      area: "Network Stabilization",
      measure: "Targeted sites remediated against the new standards",
      target: "All targeted sites*",
    },
  ],
  scorecardNote:
    "* Placeholder targets. Final targets are confirmed after the Month 1 baseline is complete.",
};

export const PLAYBOOKS: Playbook[] = [officeIntegration, executiveTakeover];

export function getPlaybook(slug: string): Playbook | undefined {
  return PLAYBOOKS.find((playbook) => playbook.slug === slug);
}
