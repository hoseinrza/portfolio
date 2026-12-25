import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import clsx from 'clsx'
import { useTheme } from '../lib/useTheme'
import { site } from '../data/site'

const links = [
  { href: '/#work', label: 'Work' },
  { href: '/#stack', label: 'Stack' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
  { href: '/cv', label: 'CV' },
]

export default function Nav() {
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location])

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4">
        <Link to="/" className="font-mono text-sm font-semibold tracking-tight">
          <span className="text-[var(--accent)]">&gt;</span> amirhossein.rezazadeh
          <span className="animate-blink text-[var(--accent)]">_</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-5 text-sm font-medium text-[var(--text-secondary)] xl:gap-7">
            {links.map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="transition-colors hover:text-[var(--accent)]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-semibold transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] lg:inline-flex"
          >
            GitHub
          </a>
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-checked={theme === 'dark'}
            role="switch"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] text-base transition-transform active:scale-90"
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        className={clsx(
          'overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] transition-all duration-300 md:hidden',
          open ? 'max-h-96 py-4' : 'max-h-0 py-0',
        )}
      >
        <ul className="flex flex-col gap-1 px-6 text-sm font-medium text-[var(--text-secondary)]">
          {links.map((l) => (
            <li key={l.href}>
              <Link to={l.href} className="block py-2 transition-colors hover:text-[var(--accent)]">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
