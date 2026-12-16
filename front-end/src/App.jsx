import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import { Login, SignUp, VerifyEmail, VerifyId, ForgotPassword } from './pages/Auth.jsx'
import { Home } from './pages/Home.jsx'
import { DocView, StudyBuddy } from './pages/Doc.jsx'
import Search from './pages/Search.jsx'
import Upload from './pages/Upload.jsx'
import { Flashcards, DeckView } from './pages/Flashcards.jsx'
import { Profile, Settings } from './pages/Profile.jsx'
import Background from './components/Background.jsx'

export default function App() {
  return (
    <>
      <Background />
      <Routes>
        <Route path="/login" element={<Login />} /><Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} /><Route path="/verify-id" element={<VerifyId />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} /><Route path="/search" element={<Search />} />
          <Route path="/doc/:id" element={<DocView />} /><Route path="/doc/:id/study-buddy" element={<StudyBuddy />} />
          <Route path="/upload" element={<Upload />} /><Route path="/flashcards" element={<Flashcards />} /><Route path="/flashcards/:id" element={<DeckView />} />
          <Route path="/profile" element={<Profile />} /><Route path="/settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}