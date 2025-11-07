import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import ScrollToTop from './components/ScrollToTop'
import BackToTop from './components/BackToTop'
import Home from './pages/Home'
import About from './pages/About'
import Courses from './pages/Courses'
import Ustaad from './pages/Ustaad'
import Timings from './pages/Timings'
import Admission from './pages/Admission'
import Feedback from './pages/Feedback'
import Contact from './pages/Contact'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navigation />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/ustaad" element={<Ustaad />} />
        <Route path="/timings" element={<Timings />} />
        <Route path="/admission" element={<Admission />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <BackToTop />
    </div>
  )
}

export default App
