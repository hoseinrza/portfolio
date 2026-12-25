import type { ReactNode } from 'react'

/**
 * Scroll reveal that never hides content.
 * In browsers with CSS scroll-driven animations the block slides up as it enters
 * the viewport. Everywhere else (and without JavaScript, or in full-page captures)
 * the content is simply visible.
 */
export default function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className ? `reveal ${className}` : 'reveal'}>{children}</div>
}
