import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../lib/store.jsx'
import { programs, years, categories } from '../data/mock.js'

export default function Upload() {
  const { addDoc, user } = useApp(); const nav = useNavigate(); const [file, setFile] = useState(null)
  const submit = (e) => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.target))
    const ext = file.name.split('.').pop().toUpperCase()
    const id = addDoc({ title: f.title, type: ['PDF', 'DOCX', 'PPTX'].includes(ext) ? ext : 'PDF', program: f.program, year: f.year, course: f.course, category: f.category, ay: f.ay, by: user.name, verified: false, desc: f.desc })
    nav(`/doc/${id}`) // TODO: POST /api/documents with the file
  }
  const L = ({ t, children }) => <label className="grid gap-1 text-sm font-bold">{t}{children}</label>
  return (
    <form onSubmit={submit} className="glass mx-auto grid max-w-2xl gap-4 bg-[#0a1a4f]/50 p-8">
      <label className="grid cursor-pointer place-items-center rounded-xl border border-dashed border-white/50 p-8 text-center">
        <span className="text-3xl font-extrabold">{file ? file.name : 'Upload'}</span>
        <span className="text-white/70">{file ? <>{(file.size / 1e6).toFixed(1)} MB • <u>Change file</u></> : 'Choose a PDF, DOCX or PPTX'}</span>
        <input type="file" required accept=".pdf,.docx,.pptx" className="sr-only" onChange={(e) => setFile(e.target.files[0])} /></label>
      {file && <p role="status" className="rounded-lg border border-emerald-500/50 bg-emerald-900/40 p-2 text-sm">✓ <b>Scan complete:</b> no duplicates of exam leaks detected. <span className="text-white/60">(Prototype: sample message)</span></p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <L t="Program"><select name="program" required className="field" defaultValue=""><option value="" disabled>Select</option>{programs.map((p) => <option key={p.code} value={p.name}>{p.name}</option>)}</select></L>
        <L t="Year level"><select name="year" required className="field" defaultValue=""><option value="" disabled>Select</option>{years.map((y) => <option key={y}>{y}</option>)}</select></L></div>
      <h2 className="border-t border-white/30 pt-3 text-2xl font-extrabold">About docu</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <L t="Course"><input name="course" required className="field" placeholder="e.g. Automata" /></L>
        <L t="Category"><select name="category" className="field">{categories.map((c) => <option key={c}>{c}</option>)}</select></L>
        <L t="Title"><input name="title" required className="field" /></L>
        <L t="Academic year"><input name="ay" required className="field" placeholder="2025-2026" /></L></div>
      <L t="Description"><textarea name="desc" rows="3" className="field" /></L>
      <label className="text-sm"><input type="checkbox" required /> I made this or have permission to share it.</label>
      <div className="flex justify-end gap-3"><button type="button" className="btn btn-ghost" onClick={() => nav(-1)}>Cancel</button><button className="btn btn-pri px-8">Upload</button></div>
    </form>
  )
}
