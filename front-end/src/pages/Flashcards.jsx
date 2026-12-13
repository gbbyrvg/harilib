import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../lib/store.jsx'

// Prototype card generator. The real one calls POST /api/flashcards/generate.
const sample = [{ q: 'What does DFA stand for?', a: 'Deterministic Finite Automaton' }, { q: 'What does NFA stand for?', a: 'Nondeterministic Finite Automaton' }, { q: 'What describes a regular language?', a: 'A regular expression' }, { q: 'What memory does a pushdown automaton add?', a: 'A stack' }]

export function Flashcards() {
  const { decks, addDeck } = useApp(); const nav = useNavigate(); const [file, setFile] = useState(null); const [busy, setBusy] = useState(false)
  const gen = () => { setBusy(true); setTimeout(() => { nav(`/flashcards/${addDeck(file.name.replace(/\.\w+$/, ''), null, sample)}`) }, 900) }
  return (
    <>
      <h1 className="mb-4 text-3xl font-extrabold">Flashcards</h1>
      <div className="glass grid place-items-center gap-4 border-dashed p-10 text-center">
        <h2 className="text-3xl font-extrabold">Make flashcards from your files</h2>
        <label className="field max-w-sm cursor-pointer">{file ? file.name : 'Choose File (PDF, DOCX or PPTX)'}<input type="file" accept=".pdf,.docx,.pptx" className="sr-only" onChange={(e) => setFile(e.target.files[0])} /></label>
        <button className="btn btn-pri px-10" disabled={!file || busy} onClick={gen}>{busy ? 'Generating…' : 'Generate Flashcards'}</button>
        <p className="text-xs text-white/60">Prototype: creates sample cards.</p></div>
      <h2 className="mb-3 mt-8 text-2xl font-extrabold">Your Decks</h2>
      <div className="grid gap-3">{decks.map((d) => <div key={d.id} className="glass flex items-center gap-3 p-4"><b className="mr-auto">{d.title}</b><small>{d.cards.length} cards</small><Link className="btn btn-pri min-h-8 rounded" to={`/flashcards/${d.id}`}>Open</Link></div>)}</div>
    </>
  )
}

export function DeckView() {
  const { id } = useParams(); const { decks, addCards, deleteCard } = useApp(); const deck = decks.find((d) => d.id === id)
  const [st, setSt] = useState(null); const [shown, setShown] = useState(false); const [bulk, setBulk] = useState(''); const [open, setOpen] = useState(false); const [fb, setFb] = useState('')
  if (!deck) return <p>Deck not found.</p>
  const mix = (a) => [...a].sort(() => Math.random() - 0.5)
  const choicesFor = (i) => mix([deck.cards[i].a, ...mix([...new Set(deck.cards.map((c) => c.a).filter((x) => x !== deck.cards[i].a))]).slice(0, 3)])
  const start = (quiz) => { const q = mix(deck.cards.map((_, i) => i)); setSt({ quiz, queue: q, total: q.length, first: 0, missed: [], streak: 0, choices: quiz ? choicesFor(q[0]) : [] }); setShown(false); setFb('') }
  const answer = (ok) => {
    const [i, ...rest] = st.queue; const missed = ok ? st.missed : [...new Set([...st.missed, i])]; const queue = ok ? rest : [...rest, i]
    setSt({ ...st, queue, missed, first: ok && !st.missed.includes(i) ? st.first + 1 : st.first, streak: ok ? st.streak + 1 : 0, choices: st.quiz && queue.length ? choicesFor(queue[0]) : [] })
    setFb(ok ? 'Correct' : `Answer: ${deck.cards[i].a}`); setShown(false)
  }
  const add = (e) => {
    e.preventDefault(); const c = bulk.split('\n').map((l) => l.split(/:(.*)/)).filter((x) => x[1]?.trim()).map((x) => ({ q: x[0].trim(), a: x[1].trim() }))
    if (!c.length) return setFb('Use the format term : meaning'); addCards(deck.id, c); setBulk(''); setFb(`${c.length} cards added`)
  }
  const cur = st && deck.cards[st.queue[0]]
  return (
    <>
      <Link to="/flashcards" className="btn btn-ghost mb-4 rounded-full">← Back</Link>
      <h1 className="mb-4 text-3xl font-extrabold">{deck.title}</h1>
      {st ? (cur ? (
        <div><p>{st.total - st.queue.length} of {st.total} done · streak {st.streak}</p><div className="my-2 h-2 rounded bg-white/20"><div className="h-2 rounded bg-[#ffd34d]" style={{ width: `${((st.total - st.queue.length) / st.total) * 100}%` }} /></div>
          {fb && <p role="status" className="text-[#ffd34d]">{fb}</p>}
          <div className="glass mt-3 grid place-items-center gap-4 p-12 text-center"><h2 className="text-3xl font-extrabold">{cur.q}</h2>
            {st.quiz ? <div className="grid w-full max-w-md gap-2">{st.choices.map((c) => <button key={c} className="btn btn-ghost" onClick={() => answer(c === cur.a)}>{c}</button>)}</div>
              : shown ? <><p className="text-xl">{cur.a}</p><div className="flex gap-3"><button className="btn btn-ghost" onClick={() => answer(false)}>Study again</button><button className="btn btn-pri" onClick={() => answer(true)}>Got it</button></div></>
                : <button className="btn btn-pri" onClick={() => setShown(true)}>Show answer</button>}</div>
          <button className="btn btn-ghost mt-3" onClick={() => setSt(null)}>Stop</button></div>
      ) : <div className="glass p-8 text-center"><h2 className="text-2xl font-extrabold">Round complete</h2><p>{st.first} of {st.total} correct on the first try</p><button className="btn btn-pri mt-3" onClick={() => start(st.quiz)}>Study again</button> <button className="btn btn-ghost" onClick={() => setSt(null)}>Done</button></div>)
        : <>
          <div className="mb-4 flex flex-wrap gap-3"><button className="btn btn-pri" disabled={!deck.cards.length} onClick={() => start(false)}>Flip cards</button>
            <button className="btn btn-pri" disabled={deck.cards.length < 4} onClick={() => start(true)}>Multiple Choice</button>{deck.cards.length < 4 && <small className="self-center text-white/70">Add 4 cards to unlock multiple choice.</small>}</div>
          <details className="glass mb-6 p-4" open={open || !deck.cards.length} onToggle={(e) => setOpen(e.target.open)}><summary className="cursor-pointer text-xl font-bold">Add cards</summary>
            <form onSubmit={add} className="mt-3 grid gap-3"><label className="text-sm">Paste your notes, one card per line as <b>term : meaning</b><textarea className="field mt-1" rows="4" value={bulk} onChange={(e) => setBulk(e.target.value)} placeholder="Stack : last in, first out" /></label><button className="btn btn-pri w-fit">Make cards</button>{fb && <p role="status" className="text-[#ffd34d]">{fb}</p>}</form></details>
          <h2 className="mb-3 text-2xl font-extrabold">All cards ({deck.cards.length})</h2>
          <div className="grid gap-2">{deck.cards.map((c, i) => <div key={i} className="glass flex items-center gap-3 p-3"><div className="mr-auto"><b>{c.q}</b><br /><small className="text-white/80">{c.a}</small></div><button className="btn btn-ghost min-h-8" onClick={() => deleteCard(deck.id, i)}>Delete</button></div>)}</div></>}
    </>
  )
}
