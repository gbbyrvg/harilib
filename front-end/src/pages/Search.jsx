import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useApp } from '../lib/store.jsx'
import { codeOf } from '../components/ui.jsx'
import { colleges, categories } from '../data/mock.js'

// Prototype matching: word overlap. The real version calls GET /api/search.
export default function Search() {
  const [sp, setSp] = useSearchParams(); const { docs } = useApp()
  const q = sp.get('q') || ''; const [text, setText] = useState(q); const [verified, setVerified] = useState(false); const [cat, setCat] = useState('')
  const words = q.toLowerCase().split(/\W+/).filter((w) => w.length > 2)
  const results = docs.map((d) => {
    const hay = (d.title + ' ' + d.course).toLowerCase(); const sn = d.snippets.find((s) => words.some((w) => s.text.toLowerCase().includes(w)))
    return { d, sn, s: words.filter((w) => hay.includes(w)).length + (sn ? 2 : 0) }
  }).filter((r) => (!words.length || r.s) && (!verified || r.d.verified) && (!cat || r.d.category === cat)).sort((a, b) => b.s - a.s)
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-4 text-3xl font-extrabold">Smart Search</h1>
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setSp({ q: text }) }}>
        <input className="field rounded-full" aria-label="Search" placeholder="Ask in your own words, e.g. how to convert NFA to DFA" value={text} onChange={(e) => setText(e.target.value)} /><button className="btn btn-pri rounded-full px-8">Search</button></form>
      <div className="my-3 flex flex-wrap gap-2">
        <select className="field w-auto rounded-full" aria-label="College"><option>College</option>{colleges.map((c) => <option key={c}>{c}</option>)}</select>
        <select className="field w-auto rounded-full" aria-label="Category" value={cat} onChange={(e) => setCat(e.target.value)}><option value="">Category</option>{categories.map((c) => <option key={c}>{c}</option>)}</select>
        <button aria-pressed={verified} onClick={() => setVerified(!verified)} className={`btn rounded-full border border-white/40 ${verified ? 'bg-[#061a55]' : 'bg-white/10'}`}>✓ Verified Only</button></div>
      <p className="mb-3 text-sm text-white/80">{results.length} results{q && <> for “{q}”</>}</p>
      <div className="grid gap-4">{results.map(({ d, sn }) => (
        <div key={d.id} className="glass bg-[#0a1a4f]/60 p-4"><div className="flex items-center gap-2"><b className="mr-auto">{d.title} <span className="font-normal text-white/70">| {codeOf(d.program)} • {d.year}</span></b>
          {d.verified && <span className="rounded-full bg-emerald-700 px-2 text-xs">✓ Verified Notes</span>}</div>
          {sn && <p className="mt-2 rounded-lg bg-white/15 p-2 text-sm"><b>Matched on Page {sn.page}:</b> “{sn.text}”</p>}
          <div className="mt-3 flex items-center justify-between"><span className="rounded-full border border-white/30 px-2 text-xs">▲ {d.upvotes} Upvotes</span><Link to={`/doc/${d.id}`} className="btn btn-pri min-h-8 rounded px-6">View</Link></div></div>))}</div>
    </div>
  )
}
