export default function ProcessFlow({ title, steps }: { title: string; steps: string[] }) {
  return (
    <section className="card rounded-xl p-7">
      <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">{title}</h2>
      <ol className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--accent)] font-mono text-[11px] text-[var(--accent)]"
            >
              {i + 1}
            </span>
            <span className="text-sm leading-snug text-[var(--text-secondary)]">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
