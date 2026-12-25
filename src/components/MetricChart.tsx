import type { ProjectChart } from '../data/projects'

const SERIES_FILLS = ['var(--text-muted)', 'var(--accent)']

/**
 * Small grouped bar chart. Data comes from the project record; no chart library.
 */
export default function MetricChart({ chart, compact = false }: { chart: ProjectChart; compact?: boolean }) {
  const groups = chart.series[0]?.values.map((v) => v.label) ?? []
  const maxValue = Math.max(...chart.series.flatMap((s) => s.values.map((v) => v.value)), 0)

  const width = 520
  const height = compact ? 128 : 236
  const padTop = compact ? 8 : 28
  const padBottom = compact ? 22 : 44
  const padX = 8
  const plotH = height - padTop - padBottom
  const groupW = (width - padX * 2) / Math.max(groups.length, 1)
  const barW = compact ? 14 : 30
  const barGap = compact ? 4 : 10
  const baseline = padTop + plotH
  const heightFor = (value: number) => (maxValue > 0 ? (value / maxValue) * plotH : 0)

  return (
    <figure>
      <figcaption className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
        {chart.title}
      </figcaption>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={chart.title}
        className={compact ? 'mt-2 h-auto w-full' : 'mt-4 h-auto w-full'}
      >
        {groups.map((group, gi) => {
          const centre = padX + gi * groupW + groupW / 2
          const seriesWidth = chart.series.length * barW + (chart.series.length - 1) * barGap
          return (
            <g key={group}>
              {chart.series.map((series, si) => {
                const value = series.values[gi]?.value ?? 0
                const barHeight = heightFor(value)
                const x = centre - seriesWidth / 2 + si * (barW + barGap)
                const y = baseline - barHeight
                return (
                  <g key={series.name}>
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={Math.max(barHeight, 0)}
                      rx={3}
                      fill={SERIES_FILLS[si % SERIES_FILLS.length]}
                      opacity={si === 0 ? 0.4 : 1}
                    />
                    {!compact && (
                      <text x={x + barW / 2} y={y - 7} textAnchor="middle" className="chart-value">
                        {value}
                      </text>
                    )}
                  </g>
                )
              })}
              <text x={centre} y={height - (compact ? 6 : 20)} textAnchor="middle" className="chart-label">
                {group}
              </text>
            </g>
          )
        })}
        <line x1={padX} y1={baseline} x2={width - padX} y2={baseline} stroke="var(--border)" />
      </svg>
      {!compact && (
        <>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)]">
            {chart.series.map((series, si) => (
              <span key={series.name} className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ background: SERIES_FILLS[si % SERIES_FILLS.length], opacity: si === 0 ? 0.4 : 1 }}
                />
                {series.name}
              </span>
            ))}
            <span className="text-[var(--text-muted)]">{chart.unit}</span>
          </div>
          {chart.note && <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">{chart.note}</p>}
        </>
      )}
    </figure>
  )
}
