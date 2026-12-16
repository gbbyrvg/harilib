import { useState } from 'react'
import { Logo } from './ui.jsx'
import './AuthLayout.css'

export default function AuthLayout({ title, subtitle, children, className = '' }) {
  return (
    <div className="auth-page">
      <Logo to="/login" />
      <div className={`glass-effect auth-card ${className}`}>
        <h1 className="auth-title">{title}</h1>
        {subtitle && <p className="auth-subtitle">{subtitle}</p>}
        <div className="auth-body">{children}</div>
      </div>
    </div>
  )
}

// required fields show a * in the placeholder; the screen-reader label stays clean
export const Field = ({ name, type = 'text', placeholder, required = true, ...p }) => (
  <input name={name} type={type} placeholder={required ? `${placeholder} *` : placeholder} aria-label={placeholder} className="field glass-input" required={required} {...p} />
)

export function PasswordField({ name, placeholder, ...p }) {
  const [show, setShow] = useState(false)
  return (
    <div className="auth-pw">
      <Field name={name} type={show ? 'text' : 'password'} placeholder={placeholder} {...p} />
      <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} className="auth-pw-toggle">
        <img src={show ? '/hide.png' : '/show.png'} alt="" />
      </button>
    </div>
  )
}