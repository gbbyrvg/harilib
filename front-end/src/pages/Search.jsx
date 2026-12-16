import { useState } from 'react'
import { Link, useSearchParams, useLocation } from 'react-router-dom'
import { useApp } from '../lib/store.jsx'
import { codeOf } from '../components/ui.jsx'
import { colleges, categories } from '../data/mock.js'
import '../components/search.css'

// Prototype matching: word overlap. The real version calls GET /api/search.
export default function Search() {
  const [sp, setSp] = useSearchParams(); const { docs } = useApp(); const loc = useLocation()
  const q = sp.get('q') || ''; const [text, setText] = useState(q); const [verified, setVerified] = useState(false); const [cat, setCat] = useState('')
  const words = q.toLowerCase().split(/\W+/).filter((w) => w.length > 2)
  const results = docs.map((d) => {
    const hay = (d.title + ' ' + d.course).toLowerCase(); const sn = d.snippets.find((s) => words.some((w) => s.text.toLowerCase().includes(w)))
    return { d, sn, s: words.filter((w) => hay.includes(w)).length + (sn ? 2 : 0) }
  }).filter((r) => (!words.length || r.s) && (!verified || r.d.verified) && (!cat || r.d.category === cat)).sort((a, b) => b.s - a.s)

  return (
    <div className="search-page">
      <h1 className="page-title">Smart Search</h1>

      <form className="search-bar" onSubmit={(e) => { e.preventDefault(); setSp({ q: text }) }}>
        <input className="glass-input search-bar-input" aria-label="Search" placeholder="Ask in your own words, e.g. how to convert NFA to DFA" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn btn-pri search-submit">Search</button>
      </form>

      <div className="search-filters">
        <select className="glass-select search-select" aria-label="College">
          <option>College</option>{colleges.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="glass-select search-select" aria-label="Category" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="">Category</option>{categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button type="button" aria-pressed={verified} onClick={() => setVerified(!verified)} className={`verified-toggle ${verified ? 'is-on' : ''}`}>
          {verified && '✓ '}Verified Only
        </button>
      </div>

      <p className="search-count">{results.length} results{q && <> for “{q}”</>}</p>

      <div className="search-results">{results.map(({ d, sn }) => (
        <div key={d.id} className="glass-effect result-card">
          <div className="result-head">
            <b className="result-title">{d.title} <span className="result-meta">| {codeOf(d.program)} • {d.year}</span></b>
            {d.verified && <span className="result-verified">✓ Verified Notes</span>}
          </div>
          {sn && <p className="result-snippet"><b>Matched on Page {sn.page}:</b> “{sn.text}”</p>}
          <div className="result-foot">
            <span className="result-votes">▲ {d.upvotes} Upvotes</span>
            <Link to={`/doc/${d.id}`} state={{ from: loc.pathname + loc.search }} className="btn btn-pri result-view">View</Link>
          </div>
        </div>))}
      </div>
    </div>
  )
}