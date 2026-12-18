import Link from "next/link";

type CtaBandProps = {
  title: string;
  body: string;
  label?: string;
  href?: string;
};

export default function CtaBand({
  title,
  body,
  label = "Book an Intro Call",
  href = "/contact",
}: CtaBandProps) {
  return (
    <section className="bg-accent text-bg">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 md:flex-row md:items-center md:justify-between md:py-20">
        <div className="max-w-xl">
          <h2 className="text-bg">{title}</h2>
          <p className="mt-4 text-bg/80">{body}</p>
        </div>
        <Link
          href={href}
          className="inline-flex shrink-0 items-center justify-center rounded-sm bg-bg px-5 py-3 text-sm font-medium text-accent transition-opacity hover:opacity-90 focus-visible:outline-bg"
        >
          {label}
        </Link>
      </div>
    </section>
  );
}
