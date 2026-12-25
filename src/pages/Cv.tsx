import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { experience } from '../data/experience'
import { projects } from '../data/projects'
import { skills } from '../data/skills'

/**
 * Printable CV built from the same data as the site.
 * Browsers can save this page as PDF with the "Print / Save as PDF" button.
 */
export default function Cv() {
  return (
    <article className="cv-page pt-32 pb-24 sm:pt-36">
      <div className="mx-auto max-w-3xl px-6">
        <div className="no-print flex items-center justify-between gap-4">
          <Link to="/" className="font-mono text-sm text-[var(--accent)] hover:underline">
            ← Back home
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition-colors hover:bg-[var(--accent-strong)]"
          >
            Print / Save as PDF
          </button>
        </div>

        <header className="mt-8 border-b border-[var(--border)] pb-6">
          <h1 className="font-display text-4xl font-bold tracking-tight">{site.name}</h1>
          <p className="mt-2 text-lg text-[var(--text-secondary)]">{site.role}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-[var(--text-muted)]">
            <li>{site.location}</li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-[var(--accent)]">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.github} className="hover:text-[var(--accent)]">
                github.com/hoseinrza
              </a>
            </li>
            <li>
              <a href={site.linkedin} className="hover:text-[var(--accent)]">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.telegram} className="hover:text-[var(--accent)]">
                {site.telegramHandle}
              </a>
            </li>
          </ul>
        </header>

        <section className="mt-8">
          <h2 className="section-label">Profile</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">{site.bio}</p>
          <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {site.education}. Research interests: {site.researchInterests.join(', ').toLowerCase()}.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="section-label">Experience</h2>
          <div className="mt-4 space-y-6">
            {experience.map((item) => (
              <div key={item.year + item.role} className="break-inside-avoid border-t border-[var(--border)] pt-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-display text-lg font-bold">{item.role}</h3>
                  <span className="font-mono text-xs text-[var(--accent)]">{item.year}</span>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">{item.context}</p>
                <ul className="mt-2 space-y-1">
                  {item.points.map((p) => (
                    <li key={p} className="flex gap-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <span aria-hidden="true" className="text-[var(--accent)]">
                        —
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">{item.tech.join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="section-label">Selected projects</h2>
          <div className="mt-4 space-y-5">
            {projects.map((p) => (
              <div key={p.slug} className="break-inside-avoid border-t border-[var(--border)] pt-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-display text-lg font-bold">{p.title}</h3>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {p.category} · {p.year}
                  </span>
                </div>
                <p className="text-sm font-medium text-[var(--text-secondary)]">{p.tagline}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{p.description}</p>
                {p.metrics && (
                  <p className="mt-1.5 font-mono text-xs text-[var(--accent)]">
                    {p.metrics.map((m) => `${m.value} (${m.label})`).join(' · ')}
                  </p>
                )}
                <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                  {p.stack.join(' · ')} — {p.github}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="section-label">Skills</h2>
          <dl className="mt-4 space-y-3">
            {skills.map((g) => (
              <div key={g.category} className="break-inside-avoid">
                <dt className="text-sm font-semibold">{g.category}</dt>
                <dd className="text-sm text-[var(--text-secondary)]">{g.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-8">
          <h2 className="section-label">Education</h2>
          <p className="mt-3 text-[15px] text-[var(--text-secondary)]">{site.education}</p>
        </section>
      </div>
    </article>
  )
}
