export default function SectionHeading({
  index,
  label,
  title,
  description,
}: {
  index: string
  label: string
  title: string
  description?: string
}) {
  return (
    <div className="mb-12">
      <span className="section-label">
        {index} / {label}
      </span>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {description && (
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]">{description}</p>
      )}
    </div>
  )
}
