import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useApp, score } from '../lib/store.jsx'
import { useDismiss } from '../lib/useDismiss.js'
import { Stars, codeOf } from '../components/ui.jsx'
import { sampleReviews, notes } from '../data/mock.js'
import '../components/doc.css'

const PER_PAGE = 3   // reviews shown per page

export function DocView() {
  const { id } = useParams(); const { docs, addReview, report, reports } = useApp(); const nav = useNavigate(); const loc = useLocation()
  const d = docs.find((x) => String(x.id) === id); const [page, setPage] = useState(1); const [zoom, setZoom] = useState(() => (window.innerWidth < 700 ? 1 : 2))
  const [rv, setRv] = useState({ u: 0, a: 0, r: 0, text: '' }); const [msg, setMsg] = useState(''); const [rp, setRp] = useState(1)
  const reportRef = useRef(null); const [flip, setFlip] = useState(false)
  useDismiss(reportRef)   // close the report menu when clicking outside
  if (!d) return <p>File not found. <Link className="auth-link" to="/">Back home</Link></p>
  const more = docs.filter((x) => x.course === d.course && x.id !== d.id)
  const reviews = [...d.reviews, ...(d.id === 1 ? sampleReviews : [])]
  const pages = Math.max(1, Math.ceil(reviews.length / PER_PAGE)); const cur = Math.min(rp, pages)
  const shown = reviews.slice((cur - 1) * PER_PAGE, cur * PER_PAGE)
  const from = loc.state?.from || '/'      // the page the user came from (Home, Smart Search, Profile). Home if opened directly
  const goBack = () => nav(from)
  // when the menu opens, check if there's room on the left of the button; if not, open it to the right instead
  const onReportToggle = (e) => { if (e.currentTarget.open) setFlip(e.currentTarget.getBoundingClientRect().right < 260) }
  const flag = (reason) => { report(d.id, reason); setMsg('Report sent. Check with your professor before relying on this file.'); if (reportRef.current) reportRef.current.open = false }
  const rate = (e) => { e.preventDefault(); if (!rv.u || !rv.a || !rv.r) return setMsg('Choose a rating for all three.'); addReview(d.id, rv); setRv({ u: 0, a: 0, r: 0, text: '' }); setMsg('Review posted.') }
  const Pick = ({ k, label }) => (
    <fieldset className="rate-row"><legend className="sr-only">{label}</legend><span>{label}</span>
      <span className="rate-stars">{[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} aria-label={`${label} ${n} stars`} onClick={() => setRv({ ...rv, [k]: n })} className={`rate-star ${rv[k] >= n ? 'is-on' : ''}`}>★</button>)}</span></fieldset>)
  return (
    <>
      <button type="button" className="btn doc-shine doc-back" onClick={goBack}>← Back</button>

      <div className="glass-effect doc-panel viewer-header">
        <div className="viewer-heading"><span className="badge-type">{d.type}</span>{d.verified && <span className="badge-verified viewer-verified">✓ Verified</span>}
          <h1 className="viewer-title">{d.title}</h1><small className="viewer-meta">{codeOf(d.program)} • {d.year} • {d.course} • A.Y. {d.ay} • by {d.by}</small></div>
        <Stars value={score(d)} count={d.ratings.count} />
        <button className="btn viewer-download" onClick={() => setMsg('Prototype: the file would download from Supabase Storage.')}>Download</button>
        <Link to={`/doc/${d.id}/study-buddy`} state={{ from }} className="btn btn-white viewer-buddy">+ Study Buddy</Link>
        <details ref={reportRef} onToggle={onReportToggle} className="viewer-report"><summary aria-label="Report this file" className="btn doc-shine viewer-report-btn">⚑</summary>
          <div className={`viewer-report-menu ${flip ? 'is-flip' : ''}`}>{['Inaccurate', 'Outdated', 'Shared without permission'].map((r) => <button key={r} className="btn viewer-report-item" onClick={() => flag(r)}>{r}</button>)}</div></details>
      </div>

      {(reports[d.id]?.length > 0 || msg) && <p role="status" className="status-msg status-msg-spaced">{msg || `Reported as ${[...new Set(reports[d.id])].join(', ').toLowerCase()}.`}</p>}

      <div className="viewer-layout">
        <div className="glass-effect doc-panel viewer-controls" aria-label="Viewer controls">
          <button className="btn doc-shine viewer-ctrl-btn" aria-label="Zoom in" onClick={() => setZoom(Math.min(3, zoom + 0.1))}>+</button>
          <button className="btn doc-shine viewer-ctrl-btn" aria-label="Zoom out" onClick={() => setZoom(Math.max(0.7, zoom - 0.1))}>−</button>
          <button className="btn doc-shine viewer-ctrl-btn" aria-label="Previous page" onClick={() => setPage(Math.max(1, page - 1))}>↑</button>
          <small className="viewer-count">{page} of 12</small>
          <button className="btn doc-shine viewer-ctrl-btn" aria-label="Next page" onClick={() => setPage(Math.min(12, page + 1))}>↓</button>
        </div>

        <div className="glass-effect doc-panel viewer-stage">
          <div className="viewer-page" style={{ transform: `scale(${zoom})` }}>
            <div className="viewer-page-title" />{Array.from({ length: 22 }, (_, i) => <div key={i} className="paper-line" style={{ width: 60 + ((i * 37) % 40) + '%' }} />)}
            <p className="viewer-page-caption">Sample page {page} (the real viewer will render the uploaded file)</p></div>
        </div>

        <aside className="glass-effect doc-panel viewer-related"><h2 className="viewer-related-title">More like this</h2>
          {more.length ? more.map((m) => (
            <Link key={m.id} to={`/doc/${m.id}`} state={{ from }} className="viewer-related-item">
              <span className="viewer-related-thumb" />
              <span className="viewer-related-text"><b>{m.title}</b><small>{codeOf(m.program)} • {m.year}</small><Stars value={score(m)} /></span>
            </Link>)) : <p className="viewer-empty">No related files yet.</p>}</aside>
      </div>

      {d.desc && (
        <section className="glass-effect doc-panel viewer-desc">
          <h2 className="viewer-desc-title">Description <span className="viewer-desc-cat">{d.category}</span></h2>
          <p className="viewer-desc-text">{d.desc}</p>
        </section>
      )}

      <section className="viewer-bottom">
        <form onSubmit={rate} className="glass-effect doc-panel rate-form"><h2 className="rate-title">Rate this material</h2>
          <Pick k="u" label="Usefulness" /><Pick k="a" label="Accuracy" /><Pick k="r" label="Relevance" />
          <textarea className="glass-input rate-text" required aria-label="Feedback" placeholder="What helped, or what is wrong?" value={rv.text} onChange={(e) => setRv({ ...rv, text: e.target.value })} />
          <button className="btn btn-pri rate-submit">Post review</button></form>
        <div className="reviews"><h2 className="reviews-title">Reviews ({reviews.length})</h2>
          <div className="reviews-list">
            {shown.map((r) => <div key={r.id} className="glass-effect doc-panel review"><b>{r.by}</b> <span className="review-score">★ {((r.u + r.a + r.r) / 3).toFixed(1)}</span>
              <small className="review-detail">Useful {r.u} · Accurate {r.a} · Relevant {r.r}</small><p>{r.text}</p></div>)}
          </div>
          {pages > 1 && (
            <div className="reviews-pager">
              <button type="button" className="btn doc-shine pager-btn" disabled={cur === 1} onClick={() => setRp(cur - 1)}>← Previous</button>
              <span className="pager-info">Page {cur} of {pages}</span>
              <button type="button" className="btn doc-shine pager-btn" disabled={cur === pages} onClick={() => setRp(cur + 1)}>Next →</button>
            </div>
          )}</div>
      </section>
    </>
  )
}

// one fake page; the real viewer will render each page of the uploaded file
const Sheet = ({ n }) => (
  <div className="buddy-sheet">
    <div className="sheet-title" style={{ width: 40 + ((n * 13) % 30) + '%' }} />
    {[0, 1, 2].map((g) => (
      <div key={g} className="sheet-group">
        <div className="sheet-sub" style={{ width: 25 + (((n + g) * 11) % 25) + '%' }} />
        {Array.from({ length: 3 + ((n + g) % 2) }, (_, i) => (
          <div key={i} className="sheet-row">
            <span className="sheet-dot" />
            <span className="sheet-line" style={{ width: 55 + (((n + g + i) * 29) % 40) + '%' }} />
          </div>
        ))}
      </div>
    ))}
    <span className="sheet-num">{n}</span>
  </div>
)

export function StudyBuddy() {
  const { id } = useParams(); const { docs } = useApp(); const d = docs.find((x) => String(x.id) === id); const loc = useLocation()
  const [chat, setChat] = useState([]); const [q, setQ] = useState(''); const [pg, setPg] = useState(1)
  if (!d) return null
  const ask = (e) => {
    e.preventDefault(); const words = q.toLowerCase().split(/\W+/)
    const own = d.course === 'Automata' ? notes : [] // sample notes exist only for the Automata files
    const hit = own.map((n) => ({ n, s: n.keys.filter((k) => words.includes(k)).length })).sort((a, b) => b.s - a.s)[0] || { s: 0 }
    setChat([...chat, { me: true, text: q }, hit.s ? { text: hit.n.text, page: hit.n.page } : { text: 'I could not find this in the verified notes for this file, so I will not guess.' }]); setQ('')
  }
  // updates "Page X of 12" from whichever sheet is in the middle of the view
  const onScroll = (e) => {
    const el = e.currentTarget
    const mid = el.scrollTop + el.clientHeight / 2
    const sheets = [...el.children]
    const i = sheets.findIndex((s) => s.offsetTop + s.offsetHeight > mid)
    setPg(i === -1 ? sheets.length : i + 1)
  }
  return (
    <div className="buddy-layout">
      <div className="glass-effect doc-panel buddy-doc">
        <div className="buddy-doc-head">
          <span className="badge-type">{d.type}</span>
          <h1 className="buddy-doc-title">{d.title}</h1>
          <span className="buddy-page-label">Page {pg} of 12</span>
          <Link className="btn doc-shine doc-back" to={`/doc/${d.id}`} state={{ from: loc.state?.from }}>← Back</Link>
        </div>
        <div className="buddy-paper" onScroll={onScroll}>
          {Array.from({ length: 12 }, (_, i) => <Sheet key={i} n={i + 1} />)}
        </div>
      </div>
      <div className="glass-effect doc-panel buddy-chat"><h2 className="buddy-title">Study Buddy</h2><small className="buddy-sub">answers only from verified PLM notes</small>
        <div className="buddy-messages" aria-live="polite">
          {!chat.length && <p className="buddy-hint">Try: “What is the difference between DFA and NFA?”</p>}
          {chat.map((m, i) => <div key={i} className={m.me ? 'buddy-msg-me' : 'buddy-msg-bot'}>{m.text}{m.page && <div className="buddy-source">✓ Source: Page {m.page} (Verified)</div>}</div>)}</div>
        <form onSubmit={ask} className="buddy-form"><input className="glass-input buddy-input" required aria-label="Ask a question" placeholder="Ask about this file" value={q} onChange={(e) => setQ(e.target.value)} /><button className="btn btn-pri">Ask</button></form>
        <p className="buddy-note">Prototype: replies come from a few sample notes.</p></div>
    </div>
  )
}