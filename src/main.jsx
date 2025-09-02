import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Landing from './landing.jsx'
import Sign from './sign.jsx'
import Leaderboard from './leaderboard.jsx'
import Question from './Question.jsx'
import Profile from './profile.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/sign-in" element={<Sign />} />
        <Route path="/home" element={<App />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/question" element={<Question />} />
        <Route path="/profile/:userId" element={<Profile />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  </StrictMode>,
)
