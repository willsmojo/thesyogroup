import type {
  OfficeIntegrationPlaybook,
  TakeoverPlaybook,
} from "@/data/playbooks";
import WorkstreamTimeline from "./WorkstreamTimeline";

function Section({
  eyebrow,
  title,
  intro,
  children,
  tinted = false,
  splittable = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  tinted?: boolean;
  /** Allow the section to break across printed pages (long sections only). */
  splittable?: boolean;
}) {
  return (
    <section
      className={`playbook-section ${splittable ? "" : "print-keep"} ${tinted ? "hairline-y bg-surface" : ""}`}
    >
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-20 print:px-0 print:py-5">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-accent">
          {eyebrow}
        </p>
        <h2 className="max-w-2xl">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl text-muted">{intro}</p>}
        <div className="mt-8 print:mt-4">{children}</div>
      </div>
    </section>
  );
}

function DataTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: string[][];
}) {
  return (
    <div className="hairline overflow-x-auto bg-bg">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-surface">
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0] + row[1]} className="hairline-t align-top">
              {row.map((cell, index) =>
                index === 0 ? (
                  <th
                    key={cell}
                    scope="row"
                    className="w-1/4 min-w-36 px-4 py-4 font-serif text-base font-medium text-ink"
                  >
                    {cell}
                  </th>
                ) : (
                  <td key={cell} className="px-4 py-4 text-ink">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function OfficeIntegrationBody({
  playbook,
}: {
  playbook: OfficeIntegrationPlaybook;
}) {
  return (
    <>
      <Section
        eyebrow="Three phases"
        title="Listen, align, then cut over"
        intro="Each phase ends in a concrete deliverable, so the decision at Day 90 rests on evidence."
      >
        <ol className="grid gap-4 lg:grid-cols-3 print:grid-cols-3 print:gap-2">
          {playbook.phases.map((phase, index) => (
            <li
              key={phase.range}
              className="phase-card hairline flex flex-col bg-bg"
            >
              <div className="hairline-b p-6 print:p-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  {`Phase ${index + 1}  \u00B7  ${phase.range}`}
                </p>
                <h3 className="mt-2">{phase.name}</h3>
              </div>
              <ul className="flex-1 space-y-3 p-6 text-sm print:space-y-1.5 print:p-3">
                {phase.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.7em] h-px w-3 shrink-0 bg-accent"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="hairline-t bg-accent-soft p-6 text-sm print:p-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  Deliverable
                </p>
                <p className="mt-1 text-ink">{phase.deliverable}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        tinted
        eyebrow="Operating guardrails"
        title="Five rules that protect the office"
      >
        <ol className="grid gap-px bg-line hairline sm:grid-cols-2 lg:grid-cols-5 print:grid-cols-5">
          {playbook.guardrails.map((rule, index) => (
            <li
              key={rule}
              className={`guardrail bg-bg p-5 print:col-span-1 print:p-3 lg:col-span-1 ${
                index === playbook.guardrails.length - 1
                  ? "sm:col-span-2"
                  : ""
              }`}
            >
              <span className="font-serif text-2xl text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-2 text-sm font-medium text-ink">{rule}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Day 90" title="Done by Day 90">
        <DataTable
          columns={["Area", "Outcome"]}
          rows={playbook.doneByDay90.map((row) => [row.area, row.outcome])}
        />
      </Section>

      <Section tinted eyebrow="Roadmap" title="Beyond Day 90">
        <ol className="grid gap-4 md:grid-cols-4 print:grid-cols-4 print:gap-2">
          {playbook.beyond.map((item) => (
            <li
              key={item.title}
              className="phase-card border-t-2 border-accent bg-bg p-5 print:p-3"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {item.window}
              </p>
              <h3 className="mt-2 text-lg">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.detail}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}

export function TakeoverBody({ playbook }: { playbook: TakeoverPlaybook }) {
  return (
    <>
      <Section
        splittable
        eyebrow="Timeline"
        title="Week by week across five tracks"
        intro={playbook.timelineNote}
      >
        <WorkstreamTimeline
          columns={playbook.timelineColumns}
          tracks={playbook.tracks}
        />
      </Section>

      <Section tinted eyebrow="Reporting" title="Executive reporting cadence">
        <div className="hairline bg-bg p-6 print:p-3">
          <ul className="grid gap-6 md:grid-cols-3 print:grid-cols-3 print:gap-3">
            {playbook.reportingCadence.map((item) => (
              <li key={item.title} className="guardrail">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  {item.cadence}
                </p>
                <h3 className="mt-2 text-lg">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section eyebrow="Day 90" title="Day-90 scorecard">
        <DataTable
          columns={["Area", "Measure", "Day-90 target"]}
          rows={playbook.scorecard.map((row) => [
            row.area,
            row.measure,
            row.target,
          ])}
        />
        <p className="mt-3 text-sm text-muted">{playbook.scorecardNote}</p>
      </Section>
    </>
  );
}
