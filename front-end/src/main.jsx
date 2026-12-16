import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import App from './App.jsx'
import './mobile.css'  
import { AppProvider } from './lib/store.jsx'
import './index.css'
import './global.css'
import './components/common.css'

// The single-file preview build has no server, so it keeps routes in memory.
const Router = import.meta.env.MODE === 'preview' ? MemoryRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <Router><AppProvider><App /></AppProvider></Router>
)
