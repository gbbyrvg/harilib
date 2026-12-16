import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom'
import { useApp } from '../lib/store.jsx'
import { useDismiss } from '../lib/useDismiss.js'
import { Logo } from './ui.jsx'
import './Layout.css'

const pill = () => 'glass-btn nav-pill'

export default function Layout() {
  const { user, logout } = useApp()
  const nav = useNavigate()
  const { pathname } = useLocation()
  const menu = useRef(null)
  useDismiss(menu)   // close the account menu when clicking outside
  useEffect(() => { if (menu.current) menu.current.open = false }, [pathname]) // close it after choosing an item
  if (!user) return <Navigate to="/login" replace />
  return (
    <>
      <header className="app-header">
        <Logo />
        <form className="search-form" onSubmit={(e) => { e.preventDefault(); nav(`/search?q=${encodeURIComponent(new FormData(e.target).get('q'))}`) }}>
          <input name="q" aria-label="Search" placeholder="Search title, subject, program" className="field search-input" />
          <button type="submit" aria-label="Search" className="search-btn">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" />
            </svg>
          </button>
        </form>
        <nav className="main-nav" aria-label="Main">
          <NavLink to="/" end className={pill}>Home</NavLink>
          <NavLink to="/flashcards" className={pill}>Flashcards</NavLink>
          <NavLink to="/upload" className={pill}>Upload</NavLink>
          <a href="https://otter-digitals.vercel.app/" target="_blank" rel="noopener noreferrer" className="glass-btn nav-pill">Otter Digitals ↗</a>
        </nav>
        <details ref={menu} className="account">
          <summary aria-label="Account menu" className="avatar account-btn">
            {user.name[0]?.toUpperCase()}
          </summary>
          <div className="account-menu">
            <b className="account-name">{user.name}</b>
            <Link className="btn btn-ghost" to="/profile">View profile</Link>
            <Link className="btn btn-ghost" to="/settings">Settings</Link>
            <button className="btn btn-ghost" onClick={() => { logout(); nav('/login') }}>Log out</button>
          </div>
        </details>
      </header>
      <main className="app-main"><Outlet /></main>
    </>
  )
}