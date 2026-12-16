import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../lib/store.jsx'
import { programs, years, categories } from '../data/mock.js'
import '../components/upload.css'

// 2025-2026 down to 2020-2021
const academicYears = Array.from({ length: 6 }, (_, i) => `${2025 - i}-${2026 - i}`)

// defined outside Upload so typed values aren't lost when the page re-renders
const L = ({ t, req, children }) => <label className={`form-label ${req ? 'is-required' : ''}`}><span className="form-label-text">{t}</span>{children}</label>

export default function Upload() {
  const { addDoc, user } = useApp(); const nav = useNavigate(); const [file, setFile] = useState(null)
  const submit = (e) => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.target))
    const ext = file.name.split('.').pop().toUpperCase()
    const id = addDoc({ title: f.title, type: ['PDF', 'DOCX', 'PPTX'].includes(ext) ? ext : 'PDF', program: f.program, year: f.year, course: f.course, category: f.category, ay: f.ay, by: user.name, verified: false, desc: f.desc })
    nav(`/doc/${id}`) // TODO: POST /api/documents with the file
  }
  return (
    <div className="upload-page">
      {/* Otter Digitals banner */}
      <div className="glass-effect upload-tools">
        <p className="upload-tools-text">Need to prepare your file first? Otter Digitals has PDF, image and document tools, including text extraction from scanned notes.</p>
        <a href="https://otter-digitals.vercel.app/" target="_blank" rel="noopener noreferrer" className="glass-btn upload-tools-btn">Open Otter Digitals ↗</a>
      </div>

      <form onSubmit={submit} className="glass-effect upload-form">
        <label className="upload-drop">
          <span className="upload-drop-title">Upload</span>
          <span className="upload-drop-row">
            <span className="glass-btn upload-drop-btn">{file ? 'Change File' : 'Choose File'}</span>
            <span className="upload-drop-sub">{file ? `${file.name} • ${(file.size / 1e6).toFixed(1)} MB` : 'No file chosen'}</span>
          </span>
          <input type="file" required accept=".pdf,.docx,.pptx" className="sr-only" onChange={(e) => setFile(e.target.files[0])} />
        </label>

        {file && <p role="status" className="upload-scan">✓ <b>Scan complete:</b> no duplicates of exam leaks detected. <span className="upload-scan-note">(Prototype: sample message)</span></p>}

        <hr className="upload-divider" />

        <div className="form-grid">
          <L t="Program"><select name="program" required className="glass-select upload-field" defaultValue=""><option value="" disabled>Select</option>{programs.map((p) => <option key={p.code} value={p.name}>{p.name}</option>)}</select></L>
          <L t="Course"><input name="course" required className="glass-input upload-field" placeholder="e.g. Automata" /></L>
        </div>

        <hr className="upload-divider" />
        <h2 className="upload-section-title">About docu</h2>

        <L t="Category"><select name="category" required className="glass-select upload-field">{categories.map((c) => <option key={c}>{c}</option>)}</select></L>
        <L t="Title"><input name="title" required className="glass-input upload-field" placeholder="e.g. Calculus 1 Reviewer" /></L>
        <div className="form-grid">
          <L t="Year level"><select name="year" required className="glass-select upload-field" defaultValue=""><option value="" disabled>Select</option>{years.map((y) => <option key={y}>{y}</option>)}</select></L>
          <L t="Academic year"><select name="ay" required className="glass-select upload-field" defaultValue=""><option value="" disabled>Select</option>{academicYears.map((y) => <option key={y}>{y}</option>)}</select></L>
        </div>
        <L t="Description"><textarea name="desc" rows="4" required className="glass-input upload-field upload-textarea" /></L>

        <label className="upload-consent"><input type="checkbox" required /> I confirm this is a student-made reviewer or consented study guide (no leaked exams or unauthorized files).</label>

        <div className="upload-actions">
          <button type="button" className="btn upload-cancel" onClick={() => nav(-1)}>Cancel</button>
          <button className="btn btn-pri upload-submit">Upload</button>
        </div>
      </form>
    </div>
  )
}