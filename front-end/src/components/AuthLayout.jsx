import { Logo } from './ui.jsx'
export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen p-8">
      <Logo to="/login" />
      <div className="glass mx-auto mt-8 max-w-md bg-[#0a1a4f]/50 p-8 text-center shadow-2xl">
        <h1 className="text-4xl font-extrabold">{title}</h1>
        {subtitle && <p className="mt-2 text-white/80">{subtitle}</p>}
        <div className="mt-6 grid gap-4 text-left">{children}</div>
      </div>
    </div>
  )
}
export const Field = ({ name, type = 'text', placeholder, ...p }) => (
  <input name={name} type={type} placeholder={placeholder} aria-label={placeholder} className="field" required {...p} />
)
