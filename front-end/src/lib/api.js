// Where the backend plugs in. The prototype uses lib/store.jsx instead.
// Planned stack: Supabase Auth, Supabase Storage (files), Supabase Postgres via the Node + Express API.
const API = import.meta.env.VITE_API_URL

export const endpoints = {
  signUp: 'Supabase Auth: supabase.auth.signUp({ email, password })',
  verifyEmail: 'Supabase Auth: supabase.auth.verifyOtp({ email, token, type: "signup" })',
  verifyId: `POST ${API}/api/verification/id (private Supabase Storage bucket, admin review)`,
  listDocs: `GET ${API}/api/documents?program=&year=&course=&q=&sort=`,
  upload: `POST ${API}/api/documents (file goes to Supabase Storage, row to Postgres)`,
  rate: `POST ${API}/api/documents/:id/reviews { usefulness, accuracy, relevance, text }`,
  report: `POST ${API}/api/documents/:id/reports { reason }`,
  search: `GET ${API}/api/search?q=&verified=`,
  studyBuddy: `POST ${API}/api/documents/:id/ask { question } (answers from verified notes only)`,
  flashcards: `POST ${API}/api/flashcards/generate { documentId }`,
}
