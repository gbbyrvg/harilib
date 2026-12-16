import { useLocation } from 'react-router-dom'
import './Background.css'

// long wavelength (1 full cycle per screen width) + shallow amplitude (235 to 365 around y=300)
const WAVE = 'M0 300 C200 235 400 235 600 300 S1000 365 1200 300 S1600 235 1800 300 S2200 365 2400 300'

// pages that keep the dark ribbon background; every other page gets the plain gradient
const AUTH_ROUTES = ['/login', '/signup', '/forgot-password', '/verify-email', '/verify-id']

// dark navy ribbons (auth pages only)
const ribbons = [
  ['#061033', '#1c3e8a', '#061033'],   // upper deep royal swell
  ['#0a1a4f', '#2f63c4', '#0a1a4f'],   // upper-mid muted blue highlight
  ['#02081f', '#07133b', '#02081f'],   // center shadow trough
  ['#0a1a4f', '#2f63c4', '#0a1a4f'],   // lower-mid muted blue highlight
  ['#061033', '#1c3e8a', '#061033'],   // lower deep royal swell
  ['#02081f', '#07133b', '#02081f'],   // bottom dark anchor wave
]

export default function Background() {
  const { pathname } = useLocation()
  const isAuth = AUTH_ROUTES.includes(pathname)
  return (
    <div className={`bg-flow ${isAuth ? 'bg-auth' : 'bg-app'}`} aria-hidden="true">
      {isAuth && ribbons.map((colors, i) => {
        const n = i + 1
        return (
          <div key={n} className={`flow-layer flow-layer-${n}`}>
            <svg className={`flow flow-${n}`} viewBox="0 0 2400 600" preserveAspectRatio="none">
              <defs>
                <linearGradient id={`flowGrad${n}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={colors[0]} />
                  <stop offset="50%" stopColor={colors[1]} />
                  <stop offset="100%" stopColor={colors[2]} />
                </linearGradient>
              </defs>
              <path d={WAVE} stroke={`url(#flowGrad${n})`} />
            </svg>
          </div>
        )
      })}
    </div>
  )
}