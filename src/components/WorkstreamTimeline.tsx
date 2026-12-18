import type { TimelineTrack } from "@/data/playbooks";

type WorkstreamTimelineProps = {
  /** Column labels, e.g. weeks 1 to 13 plus a trailing "Q2+". */
  columns: string[];
  tracks: TimelineTrack[];
  /** Label above the track names. */
  cornerLabel?: string;
};

export default function WorkstreamTimeline({
  columns,
  tracks,
  cornerLabel = "Week",
}: WorkstreamTimelineProps) {
  const count = columns.length;

  // Screen keeps a minimum column width and scrolls sideways when narrow.
  // Print drops the minimum so the whole grid fits a Letter page.
  const vars = {
    "--tl-mobile": `6.5rem repeat(${count}, minmax(3.25rem, 1fr))`,
    "--tl-screen": `10rem repeat(${count}, minmax(3.25rem, 1fr))`,
    "--tl-print": `6.75rem repeat(${count}, minmax(0, 1fr))`,
  } as React.CSSProperties;

  const gridCols =
    "[grid-template-columns:var(--tl-mobile)] sm:[grid-template-columns:var(--tl-screen)] print:[grid-template-columns:var(--tl-print)]";

  return (
    <div style={vars}>
      <p className="mb-2 text-xs text-muted lg:hidden print:hidden">
        Scroll sideways to see every week &rarr;
      </p>

      <div
        className="hairline overflow-x-auto bg-bg print:overflow-visible"
        role="region"
        aria-label="Week-by-week timeline"
        tabIndex={0}
      >
        <div className="min-w-[54rem] sm:min-w-[58rem] print:min-w-0">
          {/* Column header */}
          <div className={`grid bg-surface ${gridCols}`}>
            <div className="sticky left-0 z-10 bg-surface px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              {cornerLabel}
            </div>
            {columns.map((label) => (
              <div
                key={label}
                className="border-l border-line px-1 py-2 text-center text-xs font-semibold text-muted"
              >
                {label}
              </div>
            ))}
          </div>

          {/* Tracks */}
          {tracks.map((track) => {
            const rows = track.bars.length;
            return (
              <div
                key={track.name}
                className={`timeline-row hairline-t grid ${gridCols}`}
                style={{
                  gridTemplateRows: `repeat(${rows}, minmax(2.5rem, auto))`,
                }}
              >
                <div
                  className="sticky left-0 z-10 border-r border-line bg-bg p-2 sm:p-3"
                  style={{ gridColumn: 1, gridRow: `1 / span ${rows}` }}
                >
                  <h3 className="font-serif text-sm leading-snug sm:text-base print:text-[8.5pt] print:hyphens-auto">
                    {track.name}
                  </h3>
                </div>

                {/* Column guides */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none grid"
                  style={{
                    gridColumn: `2 / span ${count}`,
                    gridRow: `1 / span ${rows}`,
                    gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
                  }}
                >
                  {columns.map((label) => (
                    <div key={label} className="border-l border-line" />
                  ))}
                </div>

                {track.bars.map((bar, index) => (
                  <div
                    key={bar.label}
                    className="relative m-1 flex min-w-0 items-center rounded-sm bg-accent px-2 py-1 text-[11px] leading-tight text-bg print:text-[8pt]"
                    style={{
                      gridColumn: `${bar.start + 1} / ${bar.end + 2}`,
                      gridRow: index + 1,
                    }}
                  >
                    {bar.label}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
