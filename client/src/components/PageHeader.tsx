export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="max-w-3xl">
      <h1 className="font-heading text-4xl font-extrabold">{title}</h1>
      {intro && <p className="mt-3 text-lg leading-relaxed text-ink-soft">{intro}</p>}
    </div>
  );
}
