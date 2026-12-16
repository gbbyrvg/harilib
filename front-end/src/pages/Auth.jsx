import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout, { Field, PasswordField } from '../components/AuthLayout.jsx'
import { useApp } from '../lib/store.jsx'
import { colleges } from '../data/mock.js'
import '../components/auth.css'

const plm = (e) => /@plm\.edu\.ph$/i.test(e)

export function Login() {
  const { login } = useApp(); const nav = useNavigate()
  const [err, setErr] = useState('')
  const submit = (e) => {
    e.preventDefault(); const f = new FormData(e.target)
    if (!plm(f.get('email'))) return setErr('Use your PLM email (@plm.edu.ph).')
    login(f.get('email')); nav('/') // TODO: supabase.auth.signInWithPassword
  }
  return (
    <AuthLayout className="auth-card-login" title="Log In" subtitle={<>New to HariLib? <Link className="auth-link-strong" to="/signup">Create an Account</Link></>}>
      <form onSubmit={submit} className="auth-form">
        {err && <p role="alert" className="status-msg">{err}</p>}
        <Field name="email" type="email" placeholder="PLM Email" />
        <PasswordField name="password" placeholder="Password" />
        <div className="auth-row"><label><input type="checkbox" /> Remember Me</label><Link to="/forgot-password" className="auth-link">Forget Password?</Link></div>
        <button className="btn btn-pri auth-submit">Log In</button>
      </form>
    </AuthLayout>
  )
}

export function ForgotPassword() {
  const [err, setErr] = useState(''); const [sent, setSent] = useState('')
  const submit = (e) => {
    e.preventDefault(); const email = new FormData(e.target).get('email')
    if (!plm(email)) return setErr('Use your PLM email (@plm.edu.ph).')
    setErr(''); setSent(email) // TODO: supabase.auth.resetPasswordForEmail
  }
  return (
    <AuthLayout
      className="auth-card-forgot"
      title={sent ? 'Check your email' : 'Forgot Password?'}
      subtitle={sent
        ? <>We sent a password reset link to<br /><b className="verify-email">{sent}</b></>
        : 'Enter your PLM email and we will send you a link to reset your password.'}>
      {sent ? (
        <>
          <p className="proto-note">Prototype: no email is actually sent.</p>
          <Link to="/login" className="btn btn-pri auth-submit auth-submit-link">Back to Log In</Link>
          <p className="verify-resend">Didn't get it? <button type="button" className="auth-link-strong" onClick={() => setSent('')}>Try again</button></p>
        </>
      ) : (
        <form onSubmit={submit} className="auth-form">
          {err && <p role="alert" className="status-msg">{err}</p>}
          <Field name="email" type="email" placeholder="PLM Email" />
          <button className="btn btn-pri auth-submit">Send Reset Link</button>
          <p className="verify-resend"><Link className="auth-link-strong" to="/login">← Back to Log In</Link></p>
        </form>
      )}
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
    <AuthLayout className="auth-card-signup" title="Sign Up" subtitle={<>Already have an account? <Link className="auth-link-strong" to="/login">Log In</Link></>}>
      <form onSubmit={submit} className="auth-form">
        {err && <p role="alert" className="status-msg">{err}</p>}
        <Field name="name" placeholder="Full Name" /><Field name="email" type="email" placeholder="PLM Email" />
        <PasswordField name="password" placeholder="Password" minLength={8} />
        <PasswordField name="confirm" placeholder="Confirm Password" />
        <select className="field glass-input auth-select" aria-label="College" required defaultValue="">
          <option value="" disabled>Colleges *</option>
          {colleges.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <button className="btn btn-pri auth-submit">Create Account</button>
      </form>
    </AuthLayout>
  )
}

export function VerifyEmail() {
  const { state } = useLocation(); const nav = useNavigate(); const refs = useRef([]); const [code, setCode] = useState(Array(6).fill(''))
  const set = (i, v) => { const n = [...code]; n[i] = v.slice(-1).replace(/\D/, ''); setCode(n); if (n[i] && i < 5) refs.current[i + 1].focus() }
  return (
    <AuthLayout className="auth-card-verify" title="Check your email" subtitle={<>We sent a 6-digit verification code to<br /><b className="verify-email">{state?.email || 'your PLM email'}</b></>}>
      <p className="verify-note">Prototype: type any 6 digits.</p>
      <div className="verify-code">{code.map((c, i) => (
  <input key={i} ref={(el) => (refs.current[i] = el)} value={c} inputMode="numeric" aria-label={`Digit ${i + 1}`} onChange={(e) => set(i, e.target.value)}
    onKeyDown={(e) => e.key === 'Backspace' && !c && i > 0 && refs.current[i - 1].focus()} className="field verify-digit" />))}</div>
      <button disabled={code.some((c) => !c)} className="btn btn-pri auth-submit" onClick={() => nav('/verify-id', { state })}>Verify Code</button>
      <p className="verify-resend">Didn't receive the code? <button className="auth-link-strong">Resend code</button></p>
    </AuthLayout>
  )
}

function Drop({ label, required }) {
  const [f, setF] = useState(null)
  return (
    <label className="drop">
      <span className="drop-label">{label}</span>
      {f ? <b>{f.name}</b> : 'Drag a photo here or click to browse'}
      <input type="file" accept="image/*" required={required} className="sr-only" onChange={(e) => setF(e.target.files[0])} />
    </label>
  )
}

export function VerifyId() {
  const { state } = useLocation(); const { login } = useApp(); const nav = useNavigate()
  return (
    <AuthLayout className="auth-card-verify-id" title="ID Verification" subtitle="Upload your school ID so we can confirm you are a PLM student.">
      <form className="auth-form" onSubmit={(e) => { e.preventDefault(); login(state?.email || 'student@plm.edu.ph', state?.name); nav('/') }}>
        <Drop label="Front of ID (required)" required /><Drop label="Back of ID (optional)" />
        <label className="auth-consent"><input type="checkbox" required /> I confirm this is my own school ID and agree to its use for verification only.</label>
        <p className="proto-note">Prototype: the ID is not uploaded or saved.</p>
        <button className="btn btn-pri auth-submit">Submit for Verification</button>
      </form>
    </AuthLayout>
  )
}