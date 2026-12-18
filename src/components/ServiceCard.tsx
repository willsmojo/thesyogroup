import type { Service } from "@/data/services";

const ROWS = [
  { key: "problem", label: "Business problem" },
  { key: "solution", label: "Solution" },
  { key: "result", label: "Result" },
] as const;

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article
      className={`hairline grid gap-8 p-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:p-8 ${
        service.entry ? "bg-accent-soft" : "bg-bg"
      }`}
    >
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          {service.tag}
        </p>
        <h3 className="mt-3">{service.title}</h3>
        <p className="mt-3 text-sm font-medium text-ink">{service.engagement}</p>
        {service.note && (
          <p className="mt-1 text-sm text-muted">{service.note}</p>
        )}
      </header>

      <dl className="space-y-5">
        {ROWS.map((row) => (
          <div key={row.key}>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              {row.label}
            </dt>
            <dd className="mt-1 text-ink">{service[row.key]}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
