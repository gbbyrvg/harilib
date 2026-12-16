import { useState } from 'react'
import { useApp, score } from '../lib/store.jsx'
import { DocRow, Select, codeOf } from '../components/ui.jsx'
import { programs, years } from '../data/mock.js'
import '../components/home.css'

export function Home() {
  const { docs, user } = useApp()
  const [f, setF] = useState({ program: '', year: '', course: '', sort: 'top' })
  const set = (k) => (v) => setF({ ...f, [k]: v })
  const list = docs.filter((d) => (!f.program || codeOf(d.program) === f.program) && (!f.year || d.year === f.year) && (!f.course || d.course === f.course))
    .sort((a, b) => (f.sort === 'new' ? b.id - a.id : score(b) - score(a)))

  // Prototype "For You": files from the user's own program first, then the highest rated. The real version would use their activity.
  const forYou = docs.filter((d) => d.by !== user.name)
    .sort((a, b) => (codeOf(b.program) === user.program) - (codeOf(a.program) === user.program) || score(b) - score(a))
    .slice(0, 10)

  return (
    <>
      <h1 className="page-title">Find study materials</h1>
      <div className="filters">
        <Select label="Program" value={f.program} onChange={set('program')} options={programs.map((p) => p.code)} />
        <Select label="Year" value={f.year} onChange={set('year')} options={years} />
        <Select label="Subject" value={f.course} onChange={set('course')} options={[...new Set(docs.map((d) => d.course))]} />
        <select aria-label="Sort" className="field glass-select select-filter" value={f.sort} onChange={(e) => set('sort')(e.target.value)}><option value="top">Highest rated</option><option value="new">Newest</option></select>
        <button className="btn btn-ghost glass-btn filters-clear" onClick={() => setF({ program: '', year: '', course: '', sort: 'top' })}>Clear filters</button>
      </div>
      <DocRow docs={list} />

      <h2 className="section-title">For You:</h2>
      <DocRow docs={forYou} />
    </>
  )
}