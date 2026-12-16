import { createContext, useContext, useState } from 'react'
import * as seed from '../data/mock.js'

// In-memory store for the prototype. Each action maps to an API call in lib/api.js.
const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

export function AppProvider({ children }) {
  const [user, setUser] = useState(null)
  const [docs, setDocs] = useState(seed.docs)
  const [decks, setDecks] = useState(seed.decks)
  const [reports, setReports] = useState({})

  const firstLast = (name) => { const [f = '', ...l] = name.split(' '); return [f, l.join(' ')] }
  const api = {
    user, docs, decks, reports, firstLast,
    login: (email, name) => setUser({ name: name || email.split('@')[0], email, program: 'BSCS', college: '' }),
    logout: () => setUser(null),
    updateUser: (patch) => setUser((u) => ({ ...u, ...patch })),
    addDoc: (doc) => { const id = Date.now(); setDocs((d) => [{ id, ratings: { u: 0, a: 0, r: 0, count: 0 }, reviews: [], upvotes: 0, snippets: [], ay: '2025-2026', ...doc }, ...d]); return id },
    addReview: (id, rv) => setDocs((all) => all.map((d) => {
      if (d.id !== id) return d
      const n = d.ratings.count, avg = (o, v) => (o * n + v) / (n + 1)
      return { ...d, reviews: [{ id: String(Date.now()), by: user?.name || 'You', ...rv }, ...d.reviews],
        ratings: { u: avg(d.ratings.u, rv.u), a: avg(d.ratings.a, rv.a), r: avg(d.ratings.r, rv.r), count: n + 1 } }
    })),
    report: (id, reason) => setReports((r) => ({ ...r, [id]: [...(r[id] || []), reason] })),
    addDeck: (title, docId, cards = []) => { const id = 'd' + Date.now(); setDecks((d) => [{ id, title, docId, cards }, ...d]); return id },
    addCards: (id, cards) => setDecks((all) => all.map((d) => (d.id === id ? { ...d, cards: [...d.cards, ...cards] } : d))),
    deleteCard: (id, i) => setDecks((all) => all.map((d) => (d.id === id ? { ...d, cards: d.cards.filter((_, k) => k !== i) } : d))),
  }
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}
export const score = (d) => (d.ratings.count ? (d.ratings.u + d.ratings.a + d.ratings.r) / 3 : 0)
