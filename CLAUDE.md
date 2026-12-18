# the Syo Group (theSyoGroup.com) - Site Rules

## Positioning & Voice
- Brand name: `the Syo Group` (ALWAYS exact capitalization: lowercase `the`, capital `Syo`, capital `Group` in wordmark, headings, body copy and metadata). Do NOT use alternate names or alternate brand casings.
- Domain & email: `theSyoGroup.com` | `will@theSyoGroup.com`
- Tagline: "Your Embedded Tech Fiduciary."
- Principal: William Lee (21+ years enterprise IT leadership across global communications, advisory and marketing holding companies).
- Target audience: Professional-services firms (PR, comms, advertising and advisory) and PE-backed or family-office holding companies of 200 to 2,000 employees.
- Core specialties (lead with these): (1) M&A IT integration and separations, (2) Identity and lifecycle automation (Okta, HRIS-driven JML), (3) Multi-entity "Core + Extension" operating model, MSP strategy and SaaS spend, (4) Phased change management and adoption (ADKAR).
- Supporting offers (secondary): 90-day IT assessment (entry point), BCP/DR program, audit readiness (SOX, SOC 2, Vanta and NIST CSF 2.0), AI policy, pilot and adoption add-on.
- Partner boundaries (do NOT sell as direct services): vCISO or security program ownership, HIPAA/HITRUST compliance, hands-on firewall administration, DevOps/IaC/deep AWS, ServiceNow/Ariba/Archer, production AI automation with KPIs.

## Writing & Punctuation Guardrails
- Frame stories concisely: Business Problem -> Solution -> Result.
- Plain, grounded, executive tone. No hype, no buzzwords and no salesy exclamation marks.
- Never use Oxford commas in lists (write "A, B and C", not "A, B, and C").
- Never use em-dashes. Use commas, colons, parentheses or periods instead.

## Confidentiality & No-Company-Names Scrub (Hard Rule)
- Do NOT name any employer, client, prospect, agency, target or interviewer anywhere in rendered copy, metadata, data files, code comments or alt text. Describe past employers strictly by sector, size and footprint (for example "a 2,000-person global communications holding company").
- Banned employer, client and retired-brand names: VaynerX, Vayner, VaynerMedia, FGS Global, FGS, Finsbury, RLM, FGH, WPP, Shore Systems, GMG, TKO, WWE, Atlas, Project One, APA, Sterling, Woodbury, NYDFS, Goodwill, Hillspire, Springdale, Korn Ferry, Joele Frank, Harvey, Understood, Kayak, JustWorks, Stord, Butterfly, CCS, Modal, ASAP, ICR, willsmojo, Leep Group, Boring IT Group, "the sYo group", "The sYo group", "The Syo Group".
- Banned person names: Rich, Mel, JP, Terry, Scott, Mike, Donna, Khash, Axel, Destiny, Evan Seal, Randy, Seda, Kelvin, Gina, Katie, Diana, Kristin, Meghan, Tim, Curtis, Crystal, Reynard, Zack, Rachel, Brian, Kelly, Miles, John Savage, Rich Wells, Edison, Toni, Colton, Mary Abraham, Mike Nourse, Alex, Bill, Yabing.
- Allowed technical platform, vendor and standard names (stack proof only): Okta, HiBob, Greenhouse, Quest Power365, Google Workspace, Microsoft 365, Entra ID, SharePoint, Box, Slack Enterprise Grid, Zoom Phone, Mosyle, Iru, Kandji, Jamf Pro, Microsoft Intune, Windows Autopilot, Jira, Freshservice, NetSuite, Dynamics AX, BitTitan MigrationWiz, Cisco Meraki, Palo Alto Networks, Verkada, Proofpoint, SentinelOne, ReliaQuest, Vanta, NIST CSF 2.0, SOX, SOC 2, GDPR, ADKAR, Google Gemini, NotebookLM, Cloudflare, Vercel, Calendly, Cal.com.
- Allowed school name: NYU Tandon School of Engineering (Polytechnic University).

## Tech & Design System
- Next.js (App Router), TypeScript and Tailwind CSS. No unnecessary UI libraries.
- Fonts via next/font/google: Newsreader (headings) and Inter (body/UI).
- Palette (CSS custom properties in globals.css, mapped in Tailwind):
  - --bg: #F6F1E7
  - --surface: #EDE5D5
  - --ink: #1F1B16
  - --muted: #5E5448
  - --line: #D7CCB9
  - --accent: #234236
  - --accent-soft: #E1E7E2
- Keep central editable constants in `src/lib/site.ts` (brandName, domain, tagline, email, phone, linkedinUrl, aiAssistantUrl, bookingUrl, bookingProvider and navLinks).
- No server API routes required at launch. Scheduling runs through Calendly or Cal.com.

## Build & Auto-Deploy Workflow
- Do NOT start a local dev server (`npm run dev`).
- Test every page internally before pushing. Do this against the production build, not a dev server:
  1. Run `npm run build`, then serve it with the `prod-preview` entry in `.claude/launch.json` (`npm run start` on port 3000) via `preview_start`. Never run it with `npm run dev`.
  2. Open each page you changed in the built-in browser. Review the full page at desktop width and at mobile width (375px), including the mobile menu drawer when the header changes.
  3. Check for text overflowing its container, awkward line breaks, horizontal scrolling, broken connectors or diagrams, clipped or hidden elements and any mismatch with the design system above. Fix what does not look right, rebuild, restart the preview and re-check.
  4. Stop the preview server and reset the browser viewport to desktop when finished.
- After completing any feature, fix, or update:
  1. Run `npm run build` and fix any TypeScript or build errors.
  2. Test the pages internally as described above.
  3. Stage all changes (`git add .`), commit with a clear, concise message describing what changed (`git commit -m "..."`), and push directly to `main` (`git push origin main`) so Vercel deploys automatically.
  4. Confirm once the push succeeds so I know the Vercel build has started.