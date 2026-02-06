import { useState } from 'react'
import SplashScreen from './components/SplashScreen'
import FallingPetals from './components/FallingPetals'
import FloatingHearts from './components/FloatingHearts'
import Hero from './components/Hero'
import LoveStory from './components/LoveStory'
import RoseGallery from './components/RoseGallery'
import LoveMessages from './components/LoveMessages'
import Countdown from './components/Countdown'
import Footer from './components/Footer'

function App() {
  const [showSplash, setShowSplash] = useState(true)

  const handleSplashComplete = () => {
    setShowSplash(false)
  }

  return (
    <>
      {/* Cinematic Splash Screen */}
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      {/* Main App */}
      <div className={`min-h-screen relative transition-opacity duration-1000 ${showSplash ? 'opacity-0' : 'opacity-100'}`}>
        {/* Animated background elements */}
        <FallingPetals />
        <FloatingHearts />

        {/* Fixed navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 glass py-4 px-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl heart-float">🐼</span>
              <span
                className="text-2xl font-bold gradient-text"
                style={{ fontFamily: "'Great Vibes', cursive" }}
              >
                Valentine Panda
              </span>
              <span className="text-xl">💕</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-rose-200/80 hover:text-white transition-colors text-sm tracking-wide">Home</a>
              <a href="#story" className="text-rose-200/80 hover:text-white transition-colors text-sm tracking-wide">Our Story</a>
              <a href="#roses" className="text-rose-200/80 hover:text-white transition-colors text-sm tracking-wide">Roses</a>
              <a href="#messages" className="text-rose-200/80 hover:text-white transition-colors text-sm tracking-wide">Love</a>
              <a href="#countdown" className="text-rose-200/80 hover:text-white transition-colors text-sm tracking-wide">Countdown</a>
            </div>
            <button className="px-5 py-2 btn-romantic text-white rounded-full text-sm flex items-center gap-2">
              <span>Send Rose</span>
              <span>🌹</span>
            </button>
          </div>
        </nav>

        {/* Main content sections */}
        <main>
          <section id="home">
            <Hero />
          </section>

          <section id="story">
            <LoveStory />
          </section>

          <section id="roses">
            <RoseGallery />
          </section>

          <section id="messages">
            <LoveMessages />
          </section>

          <section id="countdown">
            <Countdown />
          </section>
        </main>

        {/* Footer */}
        <Footer />

        {/* Fixed love button */}
        <button className="fixed bottom-6 right-6 w-16 h-16 btn-romantic rounded-full flex items-center justify-center text-2xl pulse-glow z-50 hover:scale-110 transition-transform shadow-2xl">
          💕
        </button>

        {/* Ambient glow orbs */}
        <div className="fixed top-1/4 -left-20 w-40 h-40 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="fixed bottom-1/4 -right-20 w-60 h-60 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>
    </>
  )
}

export default App
