import { Link } from 'react-router-dom'
import { programs } from '../data/mock.js'
import { score } from '../lib/store.jsx'

export const Logo = ({ to = '/' }) => (
  <Link to={to} className="flex items-center gap-2 text-xl font-extrabold" aria-label="HariLib home">
    <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><path d="M17 2l13 7.5v15L17 32 4 24.5v-15z" fill="#2a63d6" stroke="#fff" strokeWidth="1.5" /><path d="M12 11v12M22 11v12M12 17h10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" /></svg>HariLib
  </Link>
)
export const Stars = ({ value, count }) => (
  <span className="text-[#ffd34d]" aria-label={`${value.toFixed(1)} out of 5`}>
    {'★'.repeat(Math.round(value))}<span className="opacity-40">{'★'.repeat(5 - Math.round(value))}</span>
    {count !== undefined && <span className="ml-1 text-sm text-white/80">{value.toFixed(1)} ({count} ratings)</span>}
  </span>
)
export const codeOf = (name) => programs.find((p) => p.name === name || p.code === name)?.code || name
export function DocCard({ doc }) {
  return (
    <div className="glass flex flex-col gap-1 p-3">
      <div className="relative mb-2 h-36 rounded-lg bg-white">
        <span className="absolute left-1 top-1 rounded-full bg-[#2a63d6] px-2 text-xs font-bold">{doc.type}</span>
        <div className="mx-5 mt-9 space-y-1.5">{[90, 100, 80, 95, 70].map((w, i) => <div key={i} className="h-1.5 rounded bg-slate-300" style={{ width: w + '%' }} />)}</div>
      </div>
      <b className="text-sm leading-tight">{doc.title}</b>
      <small className="text-white/80">{codeOf(doc.program)} • {doc.year} • {doc.course}</small>
      <Stars value={score(doc)} />
      <div className="flex items-center justify-between"><small className="text-white/70">by {doc.by}</small>
        <Link to={`/doc/${doc.id}`} className="btn btn-pri min-h-7 rounded px-4 text-xs">View</Link></div>
    </div>
  )
}
export const DocGrid = ({ docs }) => docs.length
  ? <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">{docs.map((d) => <DocCard key={d.id} doc={d} />)}</div>
  : <p className="glass p-6 text-white/80">Nothing here yet. Try another filter, or <Link className="underline" to="/upload">upload the first file</Link>.</p>
export const Select = ({ label, value, onChange, options, className = '' }) => (
  <select aria-label={label} className={`field w-auto ${className}`} value={value} onChange={(e) => onChange(e.target.value)}>
    <option value="">{label}: all</option>{options.map((o) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
  </select>
)
