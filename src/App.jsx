import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import TheConcertExperience from './pages/experience/TheConcert/TheConcertExperience'
import TheAnchorExperience from './pages/experience/TheAnchor/TheAnchorExperience'
import TheFinalOverExperience from './pages/experience/TheFinalOver/TheFinalOverExperience'
import TheFinalKickExperience from './pages/experience/TheFinalKick/TheFinalKickExperience'
import DigitalChaosExperience from './pages/experience/DigitalChaos/DigitalChaosExperience'
import WhatIfEarthExperience from './pages/experience/WhatIfEarth/WhatIfEarthExperience'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1A1918]">
        <Navbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/experience/the-concert" element={<TheConcertExperience />} />
            <Route path="/experience/the-anchor" element={<TheAnchorExperience />} />
            <Route path="/experience/the-final-over" element={<TheFinalOverExperience />} />
            <Route path="/experience/the-final-kick" element={<TheFinalKickExperience />} />
            <Route path="/experience/digital-chaos" element={<DigitalChaosExperience />} />
            <Route path="/experience/what-if-earth" element={<WhatIfEarthExperience />} />
            
            {/* Catch-all redirect to homepage */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}
