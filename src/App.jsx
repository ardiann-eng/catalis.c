import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ArtworkDetail from './pages/ArtworkDetail'
import Artist from './pages/Artist'
import Trading from './pages/Trading'
import Investment from './pages/Investment'
import Footer from './components/Footer'

function App() {
  return (
    <Router>
      <div className="min-h-screen gradient-bg">
        <Navbar />
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/artwork/:id" element={<ArtworkDetail />} />
            <Route path="/artist" element={<Artist />} />
            <Route path="/artist/:id" element={<Artist />} />
            <Route path="/trading" element={<Trading />} />
            <Route path="/investment" element={<Investment />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App