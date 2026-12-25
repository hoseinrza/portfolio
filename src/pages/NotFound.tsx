import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 pt-32 text-center">
      <span className="section-label">error 404</span>
      <h1 className="mt-3 font-display text-4xl font-bold">Page not found</h1>
      <p className="mt-3 text-[var(--text-secondary)]">That page does not exist.</p>
      <Link to="/" className="mt-6 font-mono text-sm font-semibold text-[var(--accent)] hover:underline">
        ← Back home
      </Link>
    </section>
  )
}
