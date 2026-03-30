import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Mission from './components/Mission'
import Impact from './components/Impact'
import Stats from './components/Stats'
import Donate from './components/Donate'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-cream selection:bg-orange-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <Impact />
        <Stats />
        <Donate />
      </main>
      <Footer />
    </div>
  )
}

export default App
