import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp, score } from '../lib/store.jsx'
import { DocGrid, Select, codeOf } from '../components/ui.jsx'
import { programs, years } from '../data/mock.js'

export function Home() {
  const { docs } = useApp()
  const [f, setF] = useState({ program: '', year: '', course: '', sort: 'top' })
  const set = (k) => (v) => setF({ ...f, [k]: v })
  const list = docs.filter((d) => (!f.program || codeOf(d.program) === f.program) && (!f.year || d.year === f.year) && (!f.course || d.course === f.course))
    .sort((a, b) => (f.sort === 'new' ? b.id - a.id : score(b) - score(a)))
  return (
    <>
      <h1 className="mb-4 text-3xl font-extrabold">Find study materials</h1>
      <div className="mb-6 flex flex-wrap gap-3">
        <Select label="Program" value={f.program} onChange={set('program')} options={programs.map((p) => p.code)} />
        <Select label="Year" value={f.year} onChange={set('year')} options={years} />
        <Select label="Subject" value={f.course} onChange={set('course')} options={[...new Set(docs.map((d) => d.course))]} />
        <select aria-label="Sort" className="field w-auto" value={f.sort} onChange={(e) => set('sort')(e.target.value)}><option value="top">Highest rated</option><option value="new">Newest</option></select>
        <button className="btn btn-ghost rounded-full" onClick={() => setF({ program: '', year: '', course: '', sort: 'top' })}>Clear filters</button>
      </div>
      <DocGrid docs={list} />
    </>
  )
}

export function Browse() {
  const { docs } = useApp(); const [year, setYear] = useState('')
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-3"><h1 className="mr-auto text-3xl font-extrabold">Browse by program</h1><Select label="Year" value={year} onChange={setYear} options={years} /></div>
      {programs.map((p) => (
        <section key={p.code} className="mb-10"><h2 className="mb-3 text-2xl font-bold">{p.name}</h2>
          <DocGrid docs={docs.filter((d) => codeOf(d.program) === p.code && (!year || d.year === year))} /></section>
      ))}
    </>
  )
}
