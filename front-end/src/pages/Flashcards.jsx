import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../lib/store.jsx'
import '../components/flashcards.css'

// Prototype card generator. The real one calls POST /api/flashcards/generate.
const sample = [{ q: 'What does DFA stand for?', a: 'Deterministic Finite Automaton' }, { q: 'What does NFA stand for?', a: 'Nondeterministic Finite Automaton' }, { q: 'What describes a regular language?', a: 'A regular expression' }, { q: 'What memory does a pushdown automaton add?', a: 'A stack' }]

export function Flashcards() {
  const { decks, addDeck } = useApp(); const nav = useNavigate(); const [file, setFile] = useState(null); const [busy, setBusy] = useState(false)
  const gen = () => { setBusy(true); setTimeout(() => { nav(`/flashcards/${addDeck(file.name.replace(/\.\w+$/, ''), null, sample)}`) }, 900) }
  return (
    <>
      <h1 className="page-title">Flashcards</h1>

      <div className="glass-effect fc-upload">
        <h2 className="fc-upload-title">Make flashcards from your files</h2>

        <label className="fc-file">
          <span className="glass-btn fc-file-btn">Choose File</span>
          <span className="fc-file-name">{file ? file.name : 'No file chosen'}</span>
          <input type="file" accept=".pdf,.docx,.pptx" className="sr-only" onChange={(e) => setFile(e.target.files[0])} />
        </label>

        <button className="btn btn-pri fc-generate" disabled={!file || busy} onClick={gen}>{busy ? 'Generating…' : 'Generate Flashcards'}</button>
        <p className="proto-note">Prototype: creates sample cards.</p>
      </div>

      <h2 className="fc-decks-title">Your Decks</h2>
      <div className="fc-deck-list">
        {decks.map((d) => (
          <div key={d.id} className="glass-effect fc-deck">
            <b className="fc-deck-name">{d.title}</b>
            <small className="fc-deck-count">{d.cards.length} cards</small>
            <Link className="btn btn-pri fc-open" to={`/flashcards/${d.id}`}>Open</Link>
          </div>
        ))}
      </div>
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
      <Link to="/flashcards" className="btn fc-shine fc-back">← Back</Link>
      <h1 className="page-title">{deck.title}</h1>
      {st ? (cur ? (
        <div><p>{st.total - st.queue.length} of {st.total} done · streak {st.streak}</p><div className="fc-progress"><div className="fc-progress-bar" style={{ width: `${((st.total - st.queue.length) / st.total) * 100}%` }} /></div>
          {fb && <p role="status" className="status-msg">{fb}</p>}
          <div className="glass-effect fc-card"><h2 className="fc-question">{cur.q}</h2>
            {st.quiz ? <div className="fc-choices">{st.choices.map((c) => <button key={c} className="btn fc-shine fc-choice" onClick={() => answer(c === cur.a)}>{c}</button>)}</div>
              : shown ? <><p className="fc-answer">{cur.a}</p><div className="fc-actions"><button className="btn fc-shine" onClick={() => answer(false)}>Study again</button><button className="btn btn-pri" onClick={() => answer(true)}>Got it</button></div></>
                : <button className="btn btn-pri" onClick={() => setShown(true)}>Show answer</button>}</div>
          <button className="btn fc-shine fc-stop" onClick={() => setSt(null)}>Stop</button></div>
      ) : <div className="glass-effect fc-done"><h2 className="fc-done-title">Round complete</h2><p>{st.first} of {st.total} correct on the first try</p><button className="btn btn-pri fc-done-btn" onClick={() => start(st.quiz)}>Study again</button> <button className="btn fc-shine" onClick={() => setSt(null)}>Done</button></div>)
        : <>
          <div className="fc-modes"><button className="btn btn-pri" disabled={!deck.cards.length} onClick={() => start(false)}>Flip cards</button>
            <button className="btn btn-pri" disabled={deck.cards.length < 4} onClick={() => start(true)}>Multiple Choice</button>{deck.cards.length < 4 && <small className="fc-locked">Add 4 cards to unlock multiple choice.</small>}</div>
          <details className="glass-effect fc-add" open={open || !deck.cards.length} onToggle={(e) => setOpen(e.target.open)}><summary className="fc-add-title">Add cards</summary>
            <form onSubmit={add} className="fc-add-form"><label className="fc-add-label">Paste your notes, one card per line as <b>term : meaning</b><textarea className="field fc-add-text" rows="4" value={bulk} onChange={(e) => setBulk(e.target.value)} placeholder="Stack : last in, first out" /></label><button className="btn btn-pri fc-add-btn">Make cards</button>{fb && <p role="status" className="status-msg">{fb}</p>}</form></details>
          <h2 className="fc-cards-title">All cards ({deck.cards.length})</h2>
          <div className="fc-cards">{deck.cards.map((c, i) => <div key={i} className="glass-effect fc-item"><div className="fc-item-text"><b>{c.q}</b><br /><small className="fc-item-answer">{c.a}</small></div><button className="btn fc-delete" onClick={() => deleteCard(deck.id, i)}>Delete</button></div>)}</div></>}
    </>
  )
}