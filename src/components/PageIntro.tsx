type PageIntroProps = {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
};

export default function PageIntro({ eyebrow, title, children }: PageIntroProps) {
  return (
    <section className="hairline-b">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        {eyebrow && (
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-accent">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl">{title}</h1>
        {children && (
          <div className="mt-6 max-w-2xl text-lg text-muted">{children}</div>
        )}
      </div>
    </section>
  );
}
