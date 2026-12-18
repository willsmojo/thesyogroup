const CORE = [
  {
    title: "Service Desk accountability",
    note: "One owner for every user request",
  },
  {
    title: "Identity / IAM control plane",
    note: "Joiners, movers, leavers and access",
  },
];

const EXTENSIONS = [
  { title: "Networking MSP", note: "Network operations" },
  { title: "24/7 Managed SOC", note: "Monitoring and response" },
  { title: "Regional Dispatch", note: "On-site hands by region" },
  { title: "Hardware Partner", note: "Procurement and leasing" },
];

export default function OperatingModelDiagram() {
  return (
    <figure>
      {/* Desktop: connected diagram */}
      <svg
        viewBox="0 0 800 440"
        role="img"
        aria-labelledby="op-model-title op-model-desc"
        className="hidden h-auto w-full md:block"
      >
        <title id="op-model-title">Core + Extension operating model</title>
        <desc id="op-model-desc">
          An internal core of service desk accountability and an identity
          control plane, connected to four specialist extensions: a networking
          MSP, a 24/7 managed SOC, regional dispatch and a hardware partner.
        </desc>

        {/* Connectors */}
        <g
          fill="none"
          stroke="var(--muted)"
          strokeWidth="1"
          strokeDasharray="4 4"
        >
          <path d="M140 100 V125 H320 V150" />
          <path d="M660 100 V125 H480 V150" />
          <path d="M140 340 V315 H320 V290" />
          <path d="M660 340 V315 H480 V290" />
        </g>

        {/* Extensions */}
        {[
          { x: 20, y: 20, item: EXTENSIONS[0] },
          { x: 540, y: 20, item: EXTENSIONS[1] },
          { x: 20, y: 340, item: EXTENSIONS[2] },
          { x: 540, y: 340, item: EXTENSIONS[3] },
        ].map(({ x, y, item }) => (
          <g key={item.title}>
            <rect
              x={x}
              y={y}
              width="240"
              height="80"
              fill="var(--bg)"
              stroke="var(--line)"
              strokeWidth="1"
            />
            <text
              x={x + 20}
              y={y + 36}
              className="fill-ink font-serif"
              fontSize="18"
              fontWeight="500"
            >
              {item.title}
            </text>
            <text
              x={x + 20}
              y={y + 58}
              className="fill-muted font-sans"
              fontSize="13"
            >
              {item.note}
            </text>
          </g>
        ))}

        {/* Core */}
        <rect
          x="230"
          y="150"
          width="340"
          height="140"
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
        <text
          x="252"
          y="178"
          className="fill-accent font-sans"
          fontSize="11"
          fontWeight="600"
          letterSpacing="1.4"
        >
          INTERNAL CORE
        </text>
        {CORE.map((item, index) => (
          <g key={item.title}>
            <text
              x="252"
              y={214 + index * 46}
              className="fill-ink font-serif"
              fontSize="17"
              fontWeight="500"
            >
              {item.title}
            </text>
            <text
              x="252"
              y={214 + index * 46 + 18}
              className="fill-muted font-sans"
              fontSize="12"
            >
              {item.note}
            </text>
          </g>
        ))}
      </svg>

      {/* Mobile: stacked version of the same model */}
      <div className="md:hidden">
        <div className="hairline border-accent bg-accent-soft p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Internal core
          </p>
          <ul className="mt-3 space-y-3">
            {CORE.map((item) => (
              <li key={item.title}>
                <p className="font-serif text-lg text-ink">{item.title}</p>
                <p className="text-sm text-muted">{item.note}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto h-6 w-px border-l border-dashed border-muted" />
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          Specialist extensions
        </p>
        <ul className="grid gap-3">
          {EXTENSIONS.map((item) => (
            <li key={item.title} className="hairline bg-bg p-4">
              <p className="font-serif text-lg text-ink">{item.title}</p>
              <p className="text-sm text-muted">{item.note}</p>
            </li>
          ))}
        </ul>
      </div>

      <figcaption className="mt-6 text-sm text-muted">
        Control stays in the core. Capacity and depth come from specialists
        held to the core&rsquo;s standards.
      </figcaption>
    </figure>
  );
}
