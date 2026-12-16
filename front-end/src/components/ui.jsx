import { Link, useLocation } from 'react-router-dom'
import { programs } from '../data/mock.js'
import { score } from '../lib/store.jsx'
import { useEffect, useRef, useState } from 'react'
import './ui.css'

export const Logo = ({ to = '/' }) => (
  <Link to={to} className="logo" aria-label="HariLib home">
    <img src="/logo.png" alt="" className="logo-img" />HariLib
  </Link>
)
export const Stars = ({ value, count }) => (
  <span className="stars" aria-label={`${value.toFixed(1)} out of 5`}>
    {'★'.repeat(Math.round(value))}<span className="stars-empty">{'★'.repeat(5 - Math.round(value))}</span>
    {count !== undefined && <span className="stars-count">{value.toFixed(1)} ({count} ratings)</span>}
  </span>
)
export const codeOf = (name) => programs.find((p) => p.name === name || p.code === name)?.code || name

export function DocCard({ doc }) {
  const loc = useLocation()   // remembers the page the card was clicked from
  return (
    <div className="glass-effect doc-card">
      <span className="doc-badge">{doc.type}</span>
      <div className="doc-thumb">
        <div className="doc-lines">{[90, 100, 80, 95, 70].map((w, i) => <div key={i} className="doc-line" style={{ width: w + '%' }} />)}</div>
      </div>
      <b className="doc-title">{doc.title}</b>
      <small className="doc-meta">{codeOf(doc.program)} • {doc.year} • {doc.course}</small>
      <Stars value={score(doc)} />
      <div className="doc-footer"><small className="doc-author">by {doc.by}</small>
        <Link to={`/doc/${doc.id}`} state={{ from: loc.pathname + loc.search }} className="btn btn-pri doc-view">View</Link></div>
    </div>
  )
}
export const DocGrid = ({ docs }) => docs.length
  ? <div className="doc-grid">{docs.map((d) => <DocCard key={d.id} doc={d} />)}</div>
  : <p className="glass-effect empty-state">Nothing here yet. Try another filter, or <Link className="empty-link" to="/upload">upload the first file</Link>.</p>
export const Select = ({ label, value, onChange, options, className = '' }) => (
  <select aria-label={label} className={`field glass-select select-filter ${className}`} value={value} onChange={(e) => onChange(e.target.value)}>
    <option value="">{label}: ALL</option>{options.map((o) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
  </select>
)

export function DocRow({ docs }) {
  const track = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const update = () => {
    const el = track.current
    if (!el) return
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }
  useEffect(() => {
    track.current?.scrollTo({ left: 0 })   // back to the start when filters change
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [docs])
  const go = (dir) => track.current.scrollBy({ left: dir * track.current.clientWidth * 0.9, behavior: 'smooth' })
  if (!docs.length) return <DocGrid docs={docs} />   // shows the "nothing here yet" message

  const fits = edge.start && edge.end   // hide the arrows when everything already fits

  return (
    <div className="doc-row">
      {!fits && <button type="button" className="glass-btn row-arrow row-arrow-prev" aria-label="Previous" disabled={edge.start} onClick={() => go(-1)}>‹</button>}
      <div className="doc-track" ref={track} onScroll={update}>
        {docs.map((d) => <DocCard key={d.id} doc={d} />)}
      </div>
      {!fits && <button type="button" className="glass-btn row-arrow row-arrow-next" aria-label="Next" disabled={edge.end} onClick={() => go(1)}>›</button>}
    </div>
  )
}