import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import MetricChart from './MetricChart'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card group flex h-full flex-col rounded-xl p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="section-label">{project.category}</span>
        <span className="font-mono text-xs text-[var(--text-muted)]">{project.year}</span>
      </div>

      <h3 className="font-display text-2xl font-bold tracking-tight">
        <Link to={`/projects/${project.slug}`} className="transition-colors group-hover:text-[var(--accent)]">
          {project.title}
        </Link>
      </h3>
      <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">{project.tagline}</p>

      <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">{project.description}</p>

      {project.chart && (
        <div className="mt-5 rounded-lg border border-[var(--border)] bg-[var(--surface-2)]/50 p-4">
          <MetricChart chart={project.chart} compact />
        </div>
      )}

      <div className="flex-1" />

      {project.metrics && (
        <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-[var(--border)] pt-5">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <dt className="sr-only">{m.label}</dt>
              <dd className="font-mono text-sm font-semibold text-[var(--accent)]">{m.value}</dd>
              <dd className="mt-0.5 text-[11px] leading-tight text-[var(--text-muted)]">{m.label}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 4).map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-5 border-t border-[var(--border)] pt-4 text-sm font-medium">
        <a href={project.github} target="_blank" rel="noreferrer" className="text-[var(--accent)] hover:underline">
          GitHub
        </a>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="text-[var(--accent)] hover:underline">
            Live Demo
          </a>
        )}
        <Link
          to={`/projects/${project.slug}`}
          className="ml-auto text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
        >
          Case notes →
        </Link>
      </div>
    </article>
  )
}
