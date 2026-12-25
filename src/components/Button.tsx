import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import clsx from 'clsx'

type Props = {
  href?: string
  variant?: 'primary' | 'outline' | 'ghost'
  children: ReactNode
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
  target?: string
  rel?: string
}

export default function Button({
  href,
  variant = 'primary',
  children,
  className,
  onClick,
  type = 'button',
  disabled,
  target,
  rel,
}: Props) {
  const base =
    'inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
  const variants: Record<string, string> = {
    primary: 'bg-[var(--accent)] text-[var(--bg)] hover:bg-[var(--accent-strong)] hover:-translate-y-0.5',
    outline:
      'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:-translate-y-0.5',
    ghost: 'text-[var(--text-secondary)] hover:text-[var(--accent)]',
  }
  const cls = clsx(base, variants[variant], className)

  if (href) {
    if (href.startsWith('/') && !target) {
      return (
        <Link to={href} className={cls} onClick={onClick}>
          {children}
        </Link>
      )
    }
    return (
      <a href={href} className={cls} onClick={onClick} target={target} rel={rel}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
