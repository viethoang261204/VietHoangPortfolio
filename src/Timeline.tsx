import { spans, type Span } from './data'

const START = 2022 * 12 + 9 // 10/2022
const END = 2026 * 12 + 12 // hết 12/2026
const TOTAL = END - START
const pct = (m: number) => ((m - START) / TOTAL) * 100
const fmt = (d: Span['to']) => (d ? `${d[1]}/${d[0]}` : 'nay')

export default function Timeline() {
  return (
    <div className="gantt">
      <p className="legend"><span className="key lam" />Làm việc<span className="key hoc" />Học</p>
      <div className="years" aria-hidden="true">
        {[2023, 2024, 2025, 2026].map((y) => <span key={y} style={{ left: `${pct(y * 12)}%` }}>{y}</span>)}
      </div>
      <ul>
        {spans.map((s) => {
          const a = pct(s.from[0] * 12 + s.from[1] - 1)
          const b = s.to ? pct(s.to[0] * 12 + s.to[1]) : 100
          return (
            <li key={s.name}>
              <img src={`./logo/${s.logo}`} alt="" />
              <div className="who"><strong>{s.name}</strong><span>{s.role}</span></div>
              <div className="track">
                <div className={`bar ${s.kind}${s.to ? '' : ' now'}`} style={{ left: `${a}%`, width: `${b - a}%` }} />
              </div>
              <span className="span">{fmt(s.from)} – {fmt(s.to)}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
