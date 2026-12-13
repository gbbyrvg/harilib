import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout, { Field } from '../components/AuthLayout.jsx'
import { useApp } from '../lib/store.jsx'
import { colleges, programs } from '../data/mock.js'

const plm = (e) => /@plm\.edu\.ph$/i.test(e)

export function Login() {
  const { login } = useApp(); const nav = useNavigate()
  const [show, setShow] = useState(false); const [err, setErr] = useState('')
  const submit = (e) => {
    e.preventDefault(); const f = new FormData(e.target)
    if (!plm(f.get('email'))) return setErr('Use your PLM email (@plm.edu.ph).')
    login(f.get('email')); nav('/') // TODO: supabase.auth.signInWithPassword
  }
  return (
    <AuthLayout title="Log In" subtitle={<>New to HariLib? <Link className="font-bold underline" to="/signup">Create an Account</Link></>}>
      <form onSubmit={submit} className="grid gap-4">
        {err && <p role="alert" className="text-[#ffd34d]">{err}</p>}
        <Field name="email" type="email" placeholder="PLM Email" />
        <div className="relative"><Field name="password" type={show ? 'text' : 'password'} placeholder="Password" />
          <button type="button" onClick={() => setShow(!show)} aria-label="Show password" className="absolute right-3 top-3 text-sm text-white/70">{show ? 'Hide' : 'Show'}</button></div>
        <div className="flex justify-between text-sm"><label><input type="checkbox" /> Remember Me</label><a href="#forgot" className="underline">Forget Password?</a></div>
        <button className="btn btn-pri min-h-12 rounded-xl">Log In</button>
      </form>
    </AuthLayout>
  )
}

export function SignUp() {
  const nav = useNavigate(); const [err, setErr] = useState('')
  const submit = (e) => {
    e.preventDefault(); const f = new FormData(e.target)
    if (!plm(f.get('email'))) return setErr('Use your PLM email (@plm.edu.ph).')
    if (f.get('password') !== f.get('confirm')) return setErr('Passwords do not match.')
    nav('/verify-email', { state: { email: f.get('email'), name: f.get('name') } }) // TODO: supabase.auth.signUp
  }
  return (
    <AuthLayout title="Sign Up" subtitle={<>Already have an account? <Link className="font-bold underline" to="/login">Log In</Link></>}>
      <form onSubmit={submit} className="grid gap-4">
        {err && <p role="alert" className="text-[#ffd34d]">{err}</p>}
        <Field name="name" placeholder="Full Name" /><Field name="email" type="email" placeholder="PLM Email" />
        <Field name="password" type="password" placeholder="Password" minLength={8} /><Field name="confirm" type="password" placeholder="Confirm Password" />
        <select className="field" aria-label="College" required defaultValue=""><option value="" disabled>College</option>{colleges.map((c) => <option key={c}>{c}</option>)}</select>
        <button className="btn btn-pri min-h-12 rounded-xl">Create Account</button>
      </form>
    </AuthLayout>
  )
}

export function VerifyEmail() {
  const { state } = useLocation(); const nav = useNavigate(); const refs = useRef([]); const [code, setCode] = useState(Array(6).fill(''))
  const set = (i, v) => { const n = [...code]; n[i] = v.slice(-1).replace(/\D/, ''); setCode(n); if (n[i] && i < 5) refs.current[i + 1].focus() }
  return (
    <AuthLayout title="Check your email" subtitle={<>We sent a 6-digit verification code to<br /><b className="text-white">{state?.email || 'your PLM email'}</b></>}>
      <p className="text-center text-xs text-white/60">Prototype: type any 6 digits.</p>
      <div className="flex justify-center gap-2">{code.map((c, i) => (
        <input key={i} ref={(el) => (refs.current[i] = el)} value={c} inputMode="numeric" aria-label={`Digit ${i + 1}`} onChange={(e) => set(i, e.target.value)}
          onKeyDown={(e) => e.key === 'Backspace' && !c && i > 0 && refs.current[i - 1].focus()} className="field size-12 px-0 text-center text-xl" />))}</div>
      <button disabled={code.some((c) => !c)} className="btn btn-pri min-h-12 rounded-xl" onClick={() => nav('/verify-id', { state })}>Verify Code</button>
      <p className="text-center text-sm text-white/70">Didn't receive the code? <button className="font-bold underline">Resend code</button></p>
    </AuthLayout>
  )
}

function Drop({ label, required }) {
  const [f, setF] = useState(null)
  return (
    <label className="grid cursor-pointer place-items-center rounded-xl border border-dashed border-white/50 bg-[#0a1a4f]/60 p-6 text-center text-sm">
      <span className="mb-1 block text-left font-bold">{label}</span>
      {f ? <b>{f.name}</b> : 'Drag a photo here or click to browse'}
      <input type="file" accept="image/*" required={required} className="sr-only" onChange={(e) => setF(e.target.files[0])} />
    </label>
  )
}
export function VerifyId() {
  const { state } = useLocation(); const { login } = useApp(); const nav = useNavigate()
  return (
    <AuthLayout title="ID Verification" subtitle="Upload your school ID so we can confirm you are a PLM student.">
      <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); login(state?.email || 'student@plm.edu.ph', state?.name); nav('/') }}>
        <Drop label="Front of ID (required)" required /><Drop label="Back of ID (optional)" />
        <label className="text-sm"><input type="checkbox" required /> I confirm this is my own school ID and agree to its use for verification only.</label>
        <p className="text-xs text-white/60">Prototype: the ID is not uploaded or saved.</p>
        <button className="btn btn-pri min-h-12 rounded-xl">Submit for Verification</button>
      </form>
    </AuthLayout>
  )
}
