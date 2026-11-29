export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="bg-linear-to-b from-secondary to-background">
      <div className="mx-auto max-w-3xl px-4 py-16 text-center md:py-20">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">{title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{text}</p>
      </div>
    </section>
  );
}
