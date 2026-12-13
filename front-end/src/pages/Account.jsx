import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../lib/store.jsx'
import { DocGrid } from '../components/ui.jsx'
import { colleges, programs } from '../data/mock.js'

export function Profile() {
  const { user, docs } = useApp(); const mine = docs.filter((d) => d.by === user.name)
  const h = new Date().getHours(); const hi = h < 12 ? 'Good Morning!' : h < 18 ? 'Good Afternoon!' : 'Good Evening!'
  return (
    <>
      <div className="flex items-center gap-5 border-b border-white pb-6"><span className="grid size-20 place-items-center rounded-full bg-white/20 text-3xl font-bold">{user.name[0]}</span>
        <div className="mr-auto"><p className="text-xl font-bold">{hi}</p><h1 className="text-4xl font-extrabold">{user.name}</h1></div><Link to="/settings" className="btn btn-ghost rounded-full">Edit Profile</Link></div>
      <h2 className="mb-3 mt-6 text-2xl font-bold">Uploads</h2><DocGrid docs={mine} />
    </>
  )
}

export function Settings() {
  const { user, updateUser, firstLast } = useApp(); const nav = useNavigate(); const [fn, ln] = firstLast(user.name); const [msg, setMsg] = useState('')
  const save = (e) => { e.preventDefault(); const f = new FormData(e.target); updateUser({ name: `${f.get('fn')} ${f.get('ln')}`.trim(), college: f.get('college'), program: f.get('program') }); setMsg('Profile saved.') }
  const pw = (e) => { e.preventDefault(); const f = new FormData(e.target); setMsg(f.get('a') !== f.get('b') ? 'Passwords do not match.' : 'Prototype: password not changed.'); }
  const L = ({ t, children }) => <label className="grid gap-1 text-sm font-bold">{t}{children}</label>
  return (
    <div className="mx-auto max-w-3xl"><h1 className="mb-4 text-3xl font-extrabold">Settings</h1>{msg && <p role="status" className="mb-3 text-[#ffd34d]">{msg}</p>}
      <form onSubmit={save} className="glass mb-6 grid gap-4 p-6"><h2 className="text-2xl font-bold">Account</h2>
        <div className="grid gap-4 sm:grid-cols-2"><L t="First Name"><input name="fn" className="field" defaultValue={fn} /></L><L t="Last Name"><input name="ln" className="field" defaultValue={ln} /></L>
          <L t="College"><select name="college" className="field" defaultValue={user.college}><option value="">Select</option>{colleges.map((c) => <option key={c}>{c}</option>)}</select></L>
          <L t="Program"><select name="program" className="field" defaultValue={user.program}>{programs.map((p) => <option key={p.code} value={p.code}>{p.name}</option>)}</select></L></div>
        <L t="PLM Email"><input className="field" readOnly value={user.email} /></L>
        <L t="Profile Picture"><input type="file" accept="image/*" className="field" /></L><button className="btn btn-pri w-fit px-8">Save Profile</button></form>
      <form onSubmit={pw} className="glass grid gap-4 p-6"><h2 className="text-2xl font-bold">Set Password</h2>
        <div className="grid gap-4 sm:grid-cols-2"><L t="New Password"><input name="a" type="password" required className="field" /></L><L t="Confirm Password"><input name="b" type="password" required className="field" /></L></div><button className="btn btn-pri w-fit px-8">Update Password</button></form>
    </div>
  )
}
