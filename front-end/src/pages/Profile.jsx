import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../lib/store.jsx'
import { DocGrid } from '../components/ui.jsx'
import { colleges, programs } from '../data/mock.js'
import '../components/profile.css'

export function Profile() {
  const { user, docs } = useApp(); const mine = docs.filter((d) => d.by === user.name)
  const h = new Date().getHours(); const hi = h < 12 ? 'Good Morning!' : h < 18 ? 'Good Afternoon!' : 'Good Evening!'
  return (
    <>
      <div className="profile-head">
        <span className="avatar profile-avatar">{user.name[0]}</span>
        <div className="profile-info"><p className="profile-greeting">{hi}</p><h1 className="profile-name">{user.name}</h1></div>
        <Link to="/settings" className="btn profile-edit">Edit Profile</Link>
      </div>
      <h2 className="profile-uploads-title">Uploads</h2><DocGrid docs={mine} />
    </>
  )
}

// Defined outside Settings so React doesn't rebuild them on every render
const L = ({ t, req, children }) => <label className={`form-label ${req ? 'is-required' : ''}`}><span className="form-label-text">{t}</span>{children}</label>

function PasswordInput({ name }) {
  const [show, setShow] = useState(false)
  return (
    <span className="pw-wrap" style={{ position: 'relative', display: 'block' }}>
      <input name={name} type={show ? 'text' : 'password'} required className="glass-input settings-field pw-input" style={{ paddingRight: '3rem' }} />
      <button type="button" className="pw-toggle" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)}
        style={{ position: 'absolute', top: '50%', right: '0.9rem', transform: 'translateY(-50%)', width: '1.5rem', height: '1.5rem', padding: 0, border: 0, background: 'none', cursor: 'pointer' }}>
        <img src={show ? '/hide.png' : '/show.png'} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </button>
    </span>
  )
}

export function Settings() {
  const { user, updateUser, firstLast } = useApp(); const [fn, ln] = firstLast(user.name); const [msg, setMsg] = useState(''); const [pic, setPic] = useState(null)
  const save = (e) => { e.preventDefault(); const f = new FormData(e.target); updateUser({ name: `${f.get('fn')} ${f.get('ln')}`.trim(), college: f.get('college'), program: f.get('program') }); setMsg('Profile saved.') }
  const pw = (e) => { e.preventDefault(); const f = new FormData(e.target); setMsg(f.get('a') !== f.get('b') ? 'Passwords do not match.' : 'Prototype: password not changed.'); }
  return (
    <div className="settings"><h1 className="page-title">Settings</h1>{msg && <p role="status" className="status-msg status-msg-spaced">{msg}</p>}

      <form onSubmit={save} className="glass-effect settings-card settings-card-spaced"><h2 className="settings-card-title">Account</h2>
        <div className="form-grid">
          <L t="First Name"><input name="fn" required className="glass-input settings-field" defaultValue={fn} /></L>
          <L t="Last Name"><input name="ln" className="glass-input settings-field" defaultValue={ln} /></L>
          <L t="College"><select name="college" required className="glass-select settings-field" defaultValue={user.college || ''}><option value="" disabled>Select</option>{colleges.map((c) => <option key={c}>{c}</option>)}</select></L>
          <L t="Program"><select name="program" required className="glass-select settings-field" defaultValue={user.program}>{programs.map((p) => <option key={p.code} value={p.code}>{p.name}</option>)}</select></L>
        </div>
        <L t="PLM Email" req><input className="glass-input settings-field" readOnly value={user.email} /></L>

        <label className="form-label"><span className="form-label-text">Profile Picture</span>
          <span className="pic-drop">
            <span className="pic-drop-title">Upload</span>
            <span className="pic-drop-row">
              <span className="glass-btn pic-drop-btn">{pic ? 'Change File' : 'Choose File'}</span>
              <span className="pic-drop-sub">{pic ? pic.name : 'No file chosen'}</span>
            </span>
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => setPic(e.target.files[0])} />
          </span>
        </label>

        <button className="btn btn-pri settings-btn">Save Profile</button>
      </form>

      <form onSubmit={pw} className="glass-effect settings-card"><h2 className="settings-card-title">Set Password</h2>
        <div className="form-grid">
          <L t="New Password"><PasswordInput name="a" /></L>
          <L t="Confirm Password"><PasswordInput name="b" /></L>
        </div>
        <button className="btn btn-pri settings-btn">Update Password</button>
      </form>
    </div>
  )
}