import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import MetricChart from '../components/MetricChart'
import ProcessFlow from '../components/ProcessFlow'
import { projects } from '../data/projects'
import NotFound from './NotFound'

const sections: { key: 'overview' | 'problem' | 'architecture' | 'challenges' | 'results'; label: string }[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'problem', label: 'Problem' },
  { key: 'architecture', label: 'Architecture' },
  { key: 'challenges', label: 'Hard parts' },
  { key: 'results', label: 'Results' },
]

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <NotFound />

  return (
    <article className="pt-32 pb-24 sm:pt-40">
      <div className="mx-auto max-w-content px-6">
        <Reveal>
          <Link to="/#work" className="font-mono text-sm text-[var(--accent)] hover:underline">
            ← All projects
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="section-label">{project.category}</span>
            <span className="font-mono text-xs text-[var(--text-muted)]">{project.year}</span>
            {project.license && (
              <span className="font-mono text-xs text-[var(--text-muted)]">{project.license} license</span>
            )}
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
          <p className="mt-3 text-xl text-[var(--text-secondary)]">{project.tagline}</p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]">{project.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={project.github} target="_blank" rel="noreferrer" variant="outline">
              View on GitHub
            </Button>
            {project.demo && (
              <Button href={project.demo} target="_blank" rel="noreferrer" variant="primary">
                Live demo
              </Button>
            )}
            {project.links?.map((link) => (
              <Button key={link.href} href={link.href} target="_blank" rel="noreferrer" variant="ghost">
                {link.label} ↗
              </Button>
            ))}
          </div>
        </Reveal>

        {project.metrics && (
          <Reveal>
            <dl className="mt-10 grid gap-6 border-y border-[var(--border)] py-7 sm:grid-cols-3">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="text-xs text-[var(--text-muted)]">{m.label}</dt>
                  <dd className="mt-1 font-mono text-2xl font-semibold text-[var(--accent)]">{m.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}

        <div className="mt-10 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>

        {project.chart && (
          <Reveal>
            <div className="card mt-10 rounded-xl p-7">
              <MetricChart chart={project.chart} />
            </div>
          </Reveal>
        )}

        {project.pipeline && (
          <Reveal>
            <div className="mt-6">
              <ProcessFlow title={project.pipeline.title} steps={project.pipeline.steps} />
            </div>
          </Reveal>
        )}

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {sections.map((s, i) => (
            <Reveal key={s.key} className={s.key === 'overview' ? 'md:col-span-2' : ''}>
              <section className="card h-full rounded-xl p-7">
                <h2 className="mb-1 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                  0{i + 1} — {s.label}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">{project.detail[s.key]}</p>
              </section>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 border-t border-[var(--border)] pt-10">
          <h2 className="font-display text-xl font-bold">More projects</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {projects
              .filter((p) => p.slug !== project.slug)
              .slice(0, 4)
              .map((p) => (
                <Link
                  key={p.slug}
                  to={`/projects/${p.slug}`}
                  className="card flex items-baseline justify-between gap-4 rounded-xl px-5 py-4 transition-colors hover:border-[var(--accent)]"
                >
                  <span className="font-medium">{p.title}</span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">{p.category}</span>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </article>
  )
}
