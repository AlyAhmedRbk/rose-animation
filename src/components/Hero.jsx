import { useState, useEffect } from 'react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [textIndex, setTextIndex] = useState(0);

  const lovePoems = [
    "In your eyes, I found my home...",
    "Two hearts, one beautiful journey...",
    "Forever starts with you...",
    "You are my favorite hello...",
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % lovePoems.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Ambient bokeh lights */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={`bokeh-${i}`}
            className="absolute rounded-full bokeh"
            style={{
              width: `${100 + Math.random() * 200}px`,
              height: `${100 + Math.random() * 200}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `radial-gradient(circle, ${
                i % 3 === 0 ? 'rgba(255, 26, 92, 0.15)' :
                i % 3 === 1 ? 'rgba(255, 105, 180, 0.1)' :
                'rgba(255, 200, 220, 0.08)'
              } 0%, transparent 70%)`,
              animationDelay: `${i * 0.5}s`,
              filter: 'blur(40px)',
            }}
          />
        ))}
      </div>

      {/* Soft radial glow */}
      <div className="absolute inset-0 bg-gradient-radial from-rose-900/20 via-transparent to-transparent" />

      {/* Main content */}
      <div className={`relative z-10 text-center px-4 max-w-5xl mx-auto transition-all duration-1500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

        {/* Decorative top element */}
        <div className="flex justify-center items-center gap-4 mb-8">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-rose-400/50" />
          <span className="text-rose-300 text-sm tracking-[0.3em] uppercase font-light">A Celebration of Love</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-rose-400/50" />
        </div>

        {/* Animated panda with glow */}
        <div className="relative inline-block mb-8">
          <div className="absolute inset-0 blur-3xl bg-rose-500/30 rounded-full scale-150" />
          <div className="text-7xl md:text-8xl lg:text-9xl heart-float relative">
            🐼
          </div>
          {/* Heart above panda */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-4xl heartbeat">❤️</div>
          {/* Orbiting hearts */}
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute text-xl"
              style={{
                animation: `orbit ${8 + i}s linear infinite`,
                animationDelay: `${i * -1.3}s`,
                top: '50%',
                left: '50%',
                transformOrigin: '0 0',
              }}
            >
              <span style={{
                display: 'inline-block',
                animation: `reverse-orbit ${8 + i}s linear infinite`,
                animationDelay: `${i * -1.3}s`,
              }}>
                {['💕', '✨', '💖', '🌸', '💗', '✨'][i]}
              </span>
            </div>
          ))}
        </div>

        {/* Main title with elegant styling */}
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 font-romantic"
          style={{
            fontFamily: "'Great Vibes', cursive",
            lineHeight: 1.2,
          }}
        >
          <span className="gradient-text glow-text inline-block">Happy Valentine Day</span>
        </h1>

        {/* Panda subtitle */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="text-3xl">🐼</span>
          <p className="text-2xl md:text-3xl text-rose-100/90 font-elegant italic">
            Panda Love Edition
          </p>
          <span className="text-3xl">💕</span>
        </div>

        {/* Animated love poem */}
        <div className="h-12 mb-10 overflow-hidden">
          <p
            key={textIndex}
            className="text-lg md:text-xl text-rose-300/80 font-light tracking-wide"
            style={{
              animation: 'fade-in-up 0.8s ease-out',
            }}
          >
            "{lovePoems[textIndex]}"
          </p>
        </div>

        {/* Decorative hearts row */}
        <div className="flex justify-center items-center gap-6 mb-10">
          {['💕', '🌹', '🐼', '🌹', '💕'].map((emoji, i) => (
            <span
              key={i}
              className={`text-2xl md:text-3xl ${i === 2 ? 'text-4xl md:text-5xl heartbeat' : 'heart-float'}`}
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              {emoji}
            </span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="group px-8 py-4 btn-romantic text-white text-lg font-medium rounded-full relative overflow-hidden">
            <span className="relative z-10 flex items-center justify-center gap-2">
              Send Your Love
              <span className="group-hover:translate-x-1 transition-transform">💌</span>
            </span>
          </button>
          <button className="px-8 py-4 glass-strong text-rose-100 text-lg font-medium rounded-full hover:bg-white/10 transition-all duration-300 border border-rose-400/30 hover:border-rose-400/60">
            Explore Roses 🌹
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 text-rose-300/60">
            <span className="text-xs tracking-widest uppercase">Scroll to Explore</span>
            <div className="w-6 h-10 border-2 border-rose-400/30 rounded-full flex justify-center pt-2">
              <div className="w-1.5 h-3 bg-rose-400/50 rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </div>

      {/* Golden sparkles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `sparkle ${2 + Math.random() * 2}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`,
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12">
            <polygon
              points="6,0 7,5 12,6 7,7 6,12 5,7 0,6 5,5"
              fill="#ffd700"
              opacity="0.6"
            />
          </svg>
        </div>
      ))}

      {/* Inline styles for orbit animation */}
      <style>{`
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(80px); }
          to { transform: rotate(360deg) translateX(80px); }
        }
        @keyframes reverse-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
