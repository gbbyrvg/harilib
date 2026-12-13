import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom'
import { useApp } from '../lib/store.jsx'
import { Logo } from './ui.jsx'

export default function Layout() {
  const { user, logout } = useApp()
  const nav = useNavigate()
  const { pathname } = useLocation()
  const menu = useRef(null)
  useEffect(() => { if (menu.current) menu.current.open = false }, [pathname]) // close the account menu after choosing an item
  if (!user) return <Navigate to="/login" replace />
  const pill = ({ isActive }) => `rounded-full border px-4 py-1.5 text-sm font-bold ${isActive ? 'border-white bg-[#061a55]' : 'border-white/30 bg-white/15'}`
  return (
    <>
      <header className="flex flex-wrap items-center gap-4 border-b border-white/20 bg-white/10 px-6 py-3 backdrop-blur-md">
        <Logo />
        <form className="relative min-w-52 flex-1 md:max-w-xs" onSubmit={(e) => { e.preventDefault(); nav(`/search?q=${encodeURIComponent(new FormData(e.target).get('q'))}`) }}>
          <input name="q" aria-label="Search" placeholder="Search title, subject, program" className="field rounded-full py-1.5 text-sm" />
        </form>
        <nav className="flex flex-wrap gap-2" aria-label="Main">
          <NavLink to="/" end className={pill}>Home</NavLink><NavLink to="/browse" className={pill}>Browse</NavLink>
          <NavLink to="/flashcards" className={pill}>Flashcards</NavLink><NavLink to="/upload" className={pill}>Upload</NavLink>
          <a href="https://otter-digitals.vercel.app/" target="_blank" rel="noopener noreferrer" className={pill({ isActive: false })}>Tools ↗</a>
        </nav>
        <details ref={menu} className="relative ml-auto">
          <summary aria-label="Account menu" className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-white/30 bg-white/20 text-lg font-bold [&::-webkit-details-marker]:hidden">{user.name[0]?.toUpperCase()}</summary>
          <div className="glass absolute right-0 top-14 z-20 grid w-52 gap-2 bg-[#0a1a4f] p-3">
            <b className="truncate px-1">{user.name}</b>
            <Link className="btn btn-ghost" to="/profile">View profile</Link><Link className="btn btn-ghost" to="/settings">Settings</Link>
            <button className="btn btn-ghost" onClick={() => { logout(); nav('/login') }}>Log out</button>
          </div>
        </details>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8"><Outlet /></main>
    </>
  )
}
