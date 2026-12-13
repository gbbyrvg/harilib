import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useApp, score } from '../lib/store.jsx'
import { Stars, codeOf } from '../components/ui.jsx'
import { sampleReviews, notes } from '../data/mock.js'

export function DocView() {
  const { id } = useParams(); const { docs, addReview, report, reports } = useApp(); const nav = useNavigate()
  const d = docs.find((x) => String(x.id) === id); const [page, setPage] = useState(1); const [zoom, setZoom] = useState(1)
  const [rv, setRv] = useState({ u: 0, a: 0, r: 0, text: '' }); const [msg, setMsg] = useState('')
  if (!d) return <p>File not found. <Link className="underline" to="/">Back home</Link></p>
  const more = docs.filter((x) => x.course === d.course && x.id !== d.id)
  const reviews = [...d.reviews, ...(d.id === 1 ? sampleReviews : [])]
  const flag = (reason) => { report(d.id, reason); setMsg('Report sent. Check with your professor before relying on this file.') }
  const rate = (e) => { e.preventDefault(); if (!rv.u || !rv.a || !rv.r) return setMsg('Choose a rating for all three.'); addReview(d.id, rv); setRv({ u: 0, a: 0, r: 0, text: '' }); setMsg('Review posted.') }
  const Pick = ({ k, label }) => (
    <fieldset className="flex items-center justify-between gap-2"><legend className="sr-only">{label}</legend><span>{label}</span>
      <span>{[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} aria-label={`${label} ${n} stars`} onClick={() => setRv({ ...rv, [k]: n })} className={`text-2xl ${rv[k] >= n ? 'text-[#ffd34d]' : 'text-white/30'}`}>★</button>)}</span></fieldset>)
  return (
    <>
      <div className="glass mb-4 flex flex-wrap items-center gap-4 bg-[#0a1a4f]/60 p-4">
        <div className="mr-auto"><span className="rounded-full bg-[#2a63d6] px-2 text-xs font-bold">{d.type}</span>{d.verified && <span className="ml-2 rounded-full bg-emerald-700 px-2 text-xs font-bold">✓ Verified</span>}
          <h1 className="text-2xl font-extrabold">{d.title}</h1><small className="text-white/80">{codeOf(d.program)} • {d.year} • {d.course} • A.Y. {d.ay} • by {d.by}</small></div>
        <Stars value={score(d)} count={d.ratings.count} />
        <button className="btn bg-[#2a63d6] px-6" onClick={() => setMsg('Prototype: the file would download from Supabase Storage.')}>Download</button>
        <Link to={`/doc/${d.id}/study-buddy`} className="btn btn-white">+ Study Buddy</Link>
        <details className="relative"><summary aria-label="Report this file" className="btn btn-ghost cursor-pointer list-none">⚑</summary>
          <div className="glass absolute right-0 z-10 grid w-56 gap-1 bg-[#0a1a4f] p-2">{['Inaccurate', 'Outdated', 'Shared without permission'].map((r) => <button key={r} className="btn btn-ghost" onClick={() => flag(r)}>{r}</button>)}</div></details>
      </div>
      {(reports[d.id]?.length > 0 || msg) && <p role="status" className="mb-3 text-[#ffd34d]">{msg || `Reported as ${[...new Set(reports[d.id])].join(', ').toLowerCase()}.`}</p>}
      <div className="grid gap-4 lg:grid-cols-[72px_1fr_220px]">
        <div className="glass flex items-center gap-2 p-2 lg:flex-col" aria-label="Viewer controls">
          <button className="btn btn-ghost size-11 px-0" aria-label="Zoom in" onClick={() => setZoom(Math.min(1.4, zoom + 0.1))}>+</button>
          <button className="btn btn-ghost size-11 px-0" aria-label="Zoom out" onClick={() => setZoom(Math.max(0.7, zoom - 0.1))}>−</button>
          <button className="btn btn-ghost size-11 px-0" aria-label="Previous page" onClick={() => setPage(Math.max(1, page - 1))}>↑</button>
          <small>{page} of 12</small>
          <button className="btn btn-ghost size-11 px-0" aria-label="Next page" onClick={() => setPage(Math.min(12, page + 1))}>↓</button>
        </div>
        <div className="glass grid min-h-96 place-items-start justify-center overflow-auto bg-[#0a1a4f]/60 p-6">
          <div className="w-80 origin-top bg-white p-6" style={{ transform: `scale(${zoom})` }}>
            <div className="mb-4 h-5 w-2/3 bg-slate-400" />{Array.from({ length: 12 }, (_, i) => <div key={i} className="mb-2 h-2 rounded bg-slate-300" style={{ width: 60 + ((i * 37) % 40) + '%' }} />)}
            <p className="mt-6 text-center text-xs text-slate-500">Sample page {page} (the real viewer will render the uploaded file)</p></div>
        </div>
        <aside className="glass bg-[#0a1a4f]/60 p-3"><h2 className="mb-2 font-bold">More like this</h2>
          {more.length ? more.map((m) => <Link key={m.id} to={`/doc/${m.id}`} className="mb-2 block rounded-lg bg-white/10 p-2 text-sm"><b>{m.title}</b><br /><Stars value={score(m)} /></Link>) : <p className="text-sm text-white/70">No related files yet.</p>}</aside>
      </div>
      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <form onSubmit={rate} className="glass grid gap-3 p-5"><h2 className="text-xl font-bold">Rate this material</h2>
          <Pick k="u" label="Usefulness" /><Pick k="a" label="Accuracy" /><Pick k="r" label="Relevance" />
          <textarea className="field" required aria-label="Feedback" placeholder="What helped, or what is wrong?" value={rv.text} onChange={(e) => setRv({ ...rv, text: e.target.value })} />
          <button className="btn btn-pri">Post review</button></form>
        <div className="grid content-start gap-3"><h2 className="text-xl font-bold">Reviews ({reviews.length})</h2>
          {reviews.map((r) => <div key={r.id} className="glass p-4"><b>{r.by}</b> <span className="text-[#ffd34d]">★ {((r.u + r.a + r.r) / 3).toFixed(1)}</span>
            <small className="block text-white/70">Useful {r.u} · Accurate {r.a} · Relevant {r.r}</small><p>{r.text}</p></div>)}</div>
      </section>
    </>
  )
}

export function StudyBuddy() {
  const { id } = useParams(); const { docs } = useApp(); const d = docs.find((x) => String(x.id) === id)
  const [chat, setChat] = useState([]); const [q, setQ] = useState('')
  if (!d) return null
  const ask = (e) => {
    e.preventDefault(); const words = q.toLowerCase().split(/\W+/)
    const own = d.course === 'Automata' ? notes : [] // sample notes exist only for the Automata files
    const hit = own.map((n) => ({ n, s: n.keys.filter((k) => words.includes(k)).length })).sort((a, b) => b.s - a.s)[0] || { s: 0 }
    setChat([...chat, { me: true, text: q }, hit.s ? { text: hit.n.text, page: hit.n.page } : { text: 'I could not find this in the verified notes for this file, so I will not guess.' }]); setQ('')
  }
  return (
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <div className="glass bg-[#0a1a4f]/60 p-4"><div className="mb-3 flex items-center gap-3"><span className="rounded-full bg-[#2a63d6] px-2 text-xs font-bold">{d.type}</span><h1 className="mr-auto text-xl font-extrabold">{d.title}</h1><Link className="btn btn-ghost" to={`/doc/${d.id}`}>← Back</Link></div>
        <div className="bg-white p-8">{Array.from({ length: 14 }, (_, i) => <div key={i} className="mb-2 h-2 rounded bg-slate-300" style={{ width: 55 + ((i * 29) % 45) + '%' }} />)}</div></div>
      <div className="glass flex min-h-96 flex-col bg-[#0a1a4f]/60 p-4"><h2 className="text-2xl font-extrabold">Study Buddy</h2><small className="text-white/70">answers only from verified PLM notes</small>
        <div className="my-3 flex flex-1 flex-col gap-3" aria-live="polite">
          {!chat.length && <p className="text-sm text-white/70">Try: “What is the difference between DFA and NFA?”</p>}
          {chat.map((m, i) => <div key={i} className={m.me ? 'self-end rounded-xl bg-[#2a63d6] px-3 py-2' : 'max-w-[90%] rounded-xl bg-white/15 px-3 py-2 text-sm'}>{m.text}{m.page && <div className="mt-2 inline-block rounded-full bg-emerald-700 px-2 text-xs">✓ Source: Page {m.page} (Verified)</div>}</div>)}</div>
        <form onSubmit={ask} className="flex gap-2"><input className="field" required aria-label="Ask a question" placeholder="Ask about this file" value={q} onChange={(e) => setQ(e.target.value)} /><button className="btn btn-pri">Ask</button></form>
        <p className="mt-2 text-xs text-white/50">Prototype: replies come from a few sample notes.</p></div>
    </div>
  )
}
