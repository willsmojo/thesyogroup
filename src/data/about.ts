export type CareerEntry = {
  title: string;
  years: string;
  org: string;
  problem: string;
  solution: string[];
  result: string[];
};

export type Principle = {
  title: string;
  body: string;
};

export const CAREER: CareerEntry[] = [
  {
    title: "VP of Information Technology",
    years: "2024 to 2026",
    org: "Global communications and marketing holding company",
    problem:
      "A group of 2,000+ employees across 15 hubs ran on uneven security, mixed device management and capital-heavy hardware spend.",
    solution: [
      "Led 12 internal staff and global MSPs across a $2M+ technology portfolio.",
      "Migrated 2,500+ Apple devices from Mosyle to Iru/Kandji.",
      "Moved hardware to leasing and rolled out Google Gemini and NotebookLM to 2,000 users.",
      "Separated a 3-way conflict brand, moving ~20% of users to new identities.",
      "Moved ticketing from Jira to Freshservice with a 15-minute first-response SLA.",
    ],
    result: [
      "90% drop in security incidents.",
      "50% less on-hand device inventory.",
      "$1M+ of CapEx shifted to $90K of quarterly OpEx.",
    ],
  },
  {
    title: "Director, Technology Transformation",
    years: "2021 to 2024",
    org: "Global strategic communications and advisory firm",
    problem:
      "6x M&A growth, from 200 to 1,200 staff, left three legacy Microsoft 365 tenants and mismatched identity, device and collaboration tools.",
    solution: [
      "Merged the three tenants with Quest Power365.",
      "Moved identity from Entra ID to Okta SSO and SCIM.",
      "Standardized devices on Jamf Pro and Intune.",
      "Consolidated SharePoint into Box, introduced Zoom Phone and overhauled the BCP tabletop.",
    ],
    result: [
      "Tenant merge completed with zero business downtime.",
      "One identity, device and collaboration standard across the firm.",
    ],
  },
  {
    title: "Head of Information Technology, US",
    years: "2010 to 2021",
    org: "Strategic communications and financial PR consultancy",
    problem:
      "A growing consultancy needed new offices and outgrown on-premises email and finance systems replaced.",
    solution: [
      "Built out the Washington, D.C., Los Angeles and Tokyo offices.",
      "Moved Exchange to Microsoft 365 with BitTitan MigrationWiz.",
      "Replaced Dynamics AX with NetSuite ERP and adopted Windows Autopilot for device setup.",
    ],
    result: [
      "Cloud email and ERP in place, with repeatable office buildouts and zero-touch device setup.",
    ],
  },
  {
    title: "Mac Service Desk Lead",
    years: "2008 to 2010",
    org: "Global advertising and communications holding group",
    problem:
      "Mac users across 20+ operating companies needed consistent, dependable support.",
    solution: ["Led end-user support for the group\u2019s Mac environment."],
    result: ["A consistent support experience across the operating companies."],
  },
  {
    title: "Help Desk Manager",
    years: "2005 to 2008",
    org: "New York IT services provider",
    problem:
      "Client environments needed dependable day-to-day support and delivery.",
    solution: [
      "Ran help desk operations, endpoint support and client delivery.",
    ],
    result: [
      "Hands-on grounding in ticket flow, endpoint support and client service.",
    ],
  },
];

export const PRINCIPLES: Principle[] = [
  {
    title: "Phased over big-bang",
    body: "Pilot, learn and then expand in waves, so a wrong assumption costs a week and not a quarter.",
  },
  {
    title: "Champions over mandates",
    body: "People adopt what respected peers vouch for. I recruit champions in each office before a change reaches everyone.",
  },
  {
    title: "Honest post-mortems",
    body: "Every wave ends with a candid review of what broke and why. Rollback paths stay open until the data says otherwise.",
  },
  {
    title: "Core plus extension",
    body: "Keep accountability for the service desk and identity in a small internal core. Extend with specialist partners for depth and round-the-clock coverage.",
  },
];
