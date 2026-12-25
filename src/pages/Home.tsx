import { useState } from 'react'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { site } from '../data/site'
import { projects } from '../data/projects'
import { skills } from '../data/skills'
import { experience } from '../data/experience'

const years = new Date().getFullYear() - site.journeyStartYear

export default function Home() {
  return (
    <>
      <Hero />
      <Signals />
      <Work />
      <Stack />
      <Experience />
      <About />
      <Contact />
    </>
  )
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-16 sm:pt-40">
      <div className="mx-auto grid max-w-content items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="hero-rise">
          <span className="section-label">Backend Engineering · Computational Chemistry</span>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            {site.name}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]">{site.bio}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#work" variant="primary">
              Selected work
            </Button>
            <Button href="/projects/molecular-intelligence" variant="outline">
              Molecular ML case study
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-[var(--text-muted)]">
            <li>{site.location}</li>
            <li>{site.education}</li>
            <li>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-[var(--accent)]">
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <TerminalCard />
      </div>
    </section>
  )
}

function TerminalCard() {
  const lines: [string, string][] = [
    ['$', 'mi-benchmark run qm9-v2-sweep-best'],
    ['', ''],
    ['dataset', 'QM9 · 133,885 molecules · B3LYP DFT'],
    ['targets', 'HOMO · LUMO · HOMO–LUMO gap   [eV]'],
    ['model', 'MLP · Burn Flex CPU autodiff'],
    ['split', '80 / 10 / 10 · seeded Fisher–Yates'],
    ['', ''],
    ['HOMO', 'MAE 0.1991 eV'],
    ['LUMO', 'MAE 0.2612 eV'],
    ['gap', 'MAE 0.3232 eV'],
    ['', ''],
    ['$', 'pytest atomistic-lab  → 206 passed'],
  ]

  return (
    <figure className="hero-rise hero-rise-late card overflow-hidden rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
      <div className="flex items-center gap-2 border-b border-[var(--border)] bg-[var(--surface-2)] px-5 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-2)]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]/50" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)]/30" />
        <span className="ml-2 font-mono text-xs text-[var(--text-muted)]">research/terminal</span>
      </div>
      <pre className="overflow-x-auto px-5 py-5 font-mono text-[12.5px] leading-6">
        <code>
          {lines.map(([key, value], i) =>
            key === '' && value === '' ? (
              <span key={i}>{'\n'}</span>
            ) : (
              <span key={i} className="block">
                {key === '$' ? (
                  <>
                    <span className="text-[var(--accent-2)]">$</span>{' '}
                    <span className="text-[var(--text-primary)]">{value}</span>
                  </>
                ) : (
                  <>
                    <span className="inline-block w-20 text-[var(--text-muted)]">{key}</span>
                    <span
                      className={
                        key === 'HOMO' || key === 'LUMO' || key === 'gap'
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--text-secondary)]'
                      }
                    >
                      {value}
                    </span>
                  </>
                )}
              </span>
            ),
          )}
        </code>
      </pre>
    </figure>
  )
}

function Signals() {
  const items: [string, string][] = [
    [`${projects.length}`, 'featured projects'],
    ['0.199 eV', 'best HOMO MAE on QM9'],
    ['206', 'tests in the atomistic lab'],
    [`${years}+`, 'years shipping software'],
  ]
  return (
    <section aria-label="Key numbers" className="border-y border-[var(--border)] bg-[var(--surface)]/60">
      <dl className="mx-auto grid max-w-content grid-cols-2 gap-6 px-6 py-8 sm:grid-cols-4">
        {items.map(([value, label]) => (
          <div key={label}>
            <dt className="sr-only">{label}</dt>
            <dd className="font-mono text-xl font-semibold text-[var(--accent)] sm:text-2xl">{value}</dd>
            <dd className="mt-1 text-xs text-[var(--text-muted)]">{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Work() {
  return (
    <section id="work" className="py-24">
      <div className="mx-auto max-w-content px-6">
        <Reveal>
          <SectionHeading
            index="01"
            label="Selected work"
            title="Backends and scientific software"
            description="Every project below is public on GitHub. Each card links to case notes: the problem, the architecture, the hard parts and the measured result."
          />
        </Reveal>
        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((p) => (
            <Reveal key={p.slug} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Stack() {
  return (
    <section id="stack" className="border-t border-[var(--border)] py-24">
      <div className="mx-auto max-w-content px-6">
        <Reveal>
          <SectionHeading
            index="02"
            label="Stack"
            title="What I work with"
            description="Tools listed here are tied to shipped work, not to a list of logos."
          />
        </Reveal>
        <div className="grid gap-x-14 gap-y-10 md:grid-cols-2">
          {skills.map((g, i) => (
            <Reveal key={g.category}>
              <div className="border-t border-[var(--border)] pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-bold">{g.category}</h3>
                  <span className="font-mono text-xs text-[var(--text-muted)]">0{i + 1}</span>
                </div>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{g.blurb}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                  <span className="font-semibold text-[var(--text-secondary)]">Used in: </span>
                  {g.evidence}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="border-t border-[var(--border)] py-24">
      <div className="mx-auto max-w-content px-6">
        <Reveal>
          <SectionHeading
            index="03"
            label="Experience"
            title="Work and research path"
            description="Production backend work on live platforms, alongside independent research in computational chemistry."
          />
        </Reveal>
        <ol className="flex flex-col">
          {experience.map((item) => (
            <Reveal key={item.year + item.role}>
              <li className="grid gap-6 border-t border-[var(--border)] py-8 sm:grid-cols-[110px_1fr]">
                <div>
                  <div className="font-mono text-sm font-semibold text-[var(--accent)]">{item.year}</div>
                  {item.current && (
                    <div className="mt-2 hidden font-mono text-[11px] text-[var(--text-muted)] sm:block">current</div>
                  )}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold">{item.role}</h3>
                  <div className="mt-0.5 text-sm text-[var(--text-secondary)]">{item.context}</div>
                  <ul className="mt-4 space-y-1.5">
                    {item.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        <span aria-hidden="true" className="text-[var(--accent)]">
                          —
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tech.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="border-t border-[var(--border)] py-24">
      <div className="mx-auto grid max-w-content gap-14 px-6 md:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <SectionHeading index="04" label="About" title="Between the lab and the server" />
          <div className="space-y-4 text-[17px] leading-relaxed text-[var(--text-secondary)]">
            <p>
              I hold a <strong>{site.education}</strong> and work as a backend developer at{' '}
              <strong>Tamland</strong>, an EdTech company in {site.location}. There I build custom WordPress and
              WooCommerce functionality, REST API endpoints, role-based workflows and fixes for slow database queries.
            </p>
            <p>
              Outside work I write scientific software. <strong>Molecular Intelligence</strong> trains molecular property
              models on QM9 entirely in Rust. <strong>Atomistic PINN Lab</strong> reproduces a published
              physics-informed bond-order potential for aluminium, with 206 tests that check the physics before any
              result is reported.
            </p>
            <p>
              The habit I carry from chemistry is verification: write down the method, compute the same number two
              independent ways, keep the split seed and the hyperparameters next to the result, and state the limits of
              what the data can show.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/cv" variant="outline">
              View CV
            </Button>
          </div>
        </Reveal>
        <Reveal>
          <div className="card rounded-xl p-7">
            <span className="section-label">Research interests</span>
            <ul className="mt-5 space-y-3">
              {site.researchInterests.map((r, i) => (
                <li key={r} className="flex items-baseline gap-3 text-[15px] text-[var(--text-secondary)]">
                  <span className="font-mono text-xs text-[var(--accent)]">{String(i + 1).padStart(2, '0')}</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  function validate() {
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Please enter a valid email.'
    if (!form.message.trim()) next.message = 'Please include a message.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    const subject = encodeURIComponent(
      `Portfolio contact from ${form.name}${form.company ? ` (${form.company})` : ''}`,
    )
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})${form.company ? `\n${form.company}` : ''}`,
    )
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <section id="contact" className="border-t border-[var(--border)] py-24">
      <div className="mx-auto grid max-w-content gap-14 px-6 md:grid-cols-2">
        <Reveal>
          <SectionHeading
            index="05"
            label="Contact"
            title="Let’s build something"
            description="Open to backend roles, scientific software collaborations and research-oriented projects."
          />
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-1.5 text-sm font-medium text-[var(--text-secondary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" /> Available for work and collaboration
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href={`mailto:${site.email}`} variant="outline">
              Email
            </Button>
            <Button type="button" variant="outline" onClick={() => void copyEmail()}>
              {copied ? 'Copied' : 'Copy email'}
            </Button>
            <Button href={site.linkedin} target="_blank" rel="noreferrer" variant="outline">
              LinkedIn
            </Button>
            <Button href={site.telegram} target="_blank" rel="noreferrer" variant="outline">
              Telegram {site.telegramHandle}
            </Button>
          </div>
          <p className="mt-5 text-sm text-[var(--text-muted)]">
            Or write to{' '}
            <a href={`mailto:${site.email}`} className="font-medium text-[var(--accent)] hover:underline">
              {site.email}
            </a>
            .
          </p>
        </Reveal>

        <Reveal>
          <form onSubmit={handleSubmit} noValidate className="card flex flex-col gap-4 rounded-xl p-7" aria-label="Contact form">
            <p className="text-sm text-[var(--text-secondary)]">
              No server: this form prepares an email in your own mail app. Nothing is sent from this page.
            </p>
            {(['name', 'email', 'company', 'message'] as const).map((field) => (
              <div key={field} className="flex flex-col">
                <label htmlFor={field} className="mb-1.5 text-sm font-medium text-[var(--text-secondary)]">
                  {field === 'company' ? 'Company (optional)' : field.charAt(0).toUpperCase() + field.slice(1)}
                </label>
                {field === 'message' ? (
                  <textarea
                    id={field}
                    rows={5}
                    value={form[field]}
                    onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--accent)]"
                  />
                ) : (
                  <input
                    id={field}
                    type={field === 'email' ? 'email' : 'text'}
                    value={form[field]}
                    onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--accent)]"
                  />
                )}
                {errors[field] && <span className="mt-1 text-xs text-red-500">{errors[field]}</span>}
              </div>
            ))}
            <Button type="submit" variant="primary" className="self-start">
              Open in email client
            </Button>
            <div role="status" aria-live="polite" className="text-sm text-[var(--accent)]">
              {sent && 'Opened your email client — check for a draft to send.'}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
