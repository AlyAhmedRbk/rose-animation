import { useState, useEffect } from 'react';

const SplashScreen = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Short animation phases - total ~5 seconds
    const timers = [
      setTimeout(() => setPhase(1), 300),   // Show panda
      setTimeout(() => setPhase(2), 1000),  // Show hearts
      setTimeout(() => setPhase(3), 2000),  // Show title
      setTimeout(() => setPhase(4), 3500),  // Final sparkle
      setTimeout(() => {
        setFadeOut(true);
        setTimeout(onComplete, 800);
      }, 5000), // End at 5 seconds
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] overflow-hidden transition-all duration-800 ${
        fadeOut ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0a10] via-[#2a0a15] to-[#150510]" />

      {/* Soft glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl" />

      {/* Floating hearts background */}
      {phase >= 2 && [...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute text-2xl md:text-3xl"
          style={{
            left: `${10 + (i % 6) * 15}%`,
            top: `${20 + Math.floor(i / 6) * 50}%`,
            animation: `floatUp 3s ease-out forwards`,
            animationDelay: `${i * 0.1}s`,
            opacity: 0,
          }}
        >
          {['💕', '💖', '🌹', '✨', '💗', '❤️'][i % 6]}
        </div>
      ))}

      {/* Main content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* Panda with heart */}
        <div
          className={`relative transition-all duration-700 ${
            phase >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          }`}
        >
          {/* Glow behind panda */}
          <div className="absolute inset-0 -m-10 bg-pink-400/20 rounded-full blur-2xl" />

          {/* Panda emoji */}
          <div
            className="text-8xl md:text-9xl relative"
            style={{
              animation: phase >= 1 ? 'pandaBounce 1s ease-out' : 'none',
            }}
          >
            🐼
          </div>

          {/* Heart floating above panda */}
          <div
            className={`absolute -top-6 left-1/2 -translate-x-1/2 text-4xl transition-all duration-500 ${
              phase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ animation: phase >= 2 ? 'heartFloat 1.5s ease-in-out infinite' : 'none' }}
          >
            ❤️
          </div>

          {/* Side decorations */}
          <div
            className={`absolute -left-8 top-1/2 -translate-y-1/2 text-3xl transition-all duration-500 delay-200 ${
              phase >= 2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
            }`}
          >
            🌹
          </div>
          <div
            className={`absolute -right-8 top-1/2 -translate-y-1/2 text-3xl transition-all duration-500 delay-300 ${
              phase >= 2 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
            }`}
          >
            🌹
          </div>
        </div>

        {/* Title */}
        <div
          className={`mt-8 text-center transition-all duration-700 ${
            phase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-3"
            style={{
              fontFamily: "'Great Vibes', cursive",
              background: 'linear-gradient(135deg, #ff9ec4 0%, #ff1a5c 40%, #fff 60%, #ff1a5c 80%, #ff9ec4 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: phase >= 3 ? 'shimmer 2s linear infinite' : 'none',
              filter: 'drop-shadow(0 0 20px rgba(255, 100, 150, 0.5))',
            }}
          >
            Happy Valentine Day
          </h1>
          <div className="flex items-center justify-center gap-3 text-2xl md:text-3xl">
            <span>🐼</span>
            <span className="text-rose-300 font-light tracking-widest uppercase text-sm md:text-base">Panda</span>
            <span>💕</span>
          </div>
        </div>

        {/* Sparkles */}
        {phase >= 4 && [...Array(8)].map((_, i) => (
          <div
            key={`sparkle-${i}`}
            className="absolute"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
              animation: `sparkle 1s ease-out forwards`,
              animationDelay: `${i * 0.1}s`,
            }}
          >
            <span className="text-xl">✨</span>
          </div>
        ))}
      </div>

      {/* Bottom roses */}
      <div
        className={`absolute bottom-6 left-0 right-0 flex justify-center gap-2 transition-all duration-700 ${
          phase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className="text-2xl"
            style={{
              animation: 'bloom 0.5s ease-out forwards',
              animationDelay: `${i * 0.1}s`,
            }}
          >
            🌹
          </span>
        ))}
      </div>

      {/* Loading dots */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-1">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 bg-rose-400 rounded-full"
            style={{
              animation: 'bounce 0.6s ease-in-out infinite',
              animationDelay: `${i * 0.15}s`,
            }}
          />
        ))}
      </div>

      {/* Inline styles */}
      <style>{`
        @keyframes pandaBounce {
          0% { transform: scale(0.3) rotate(-10deg); }
          50% { transform: scale(1.1) rotate(5deg); }
          70% { transform: scale(0.95) rotate(-2deg); }
          100% { transform: scale(1) rotate(0deg); }
        }

        @keyframes heartFloat {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-10px); }
        }

        @keyframes floatUp {
          0% { opacity: 0; transform: translateY(20px); }
          50% { opacity: 0.8; }
          100% { opacity: 0; transform: translateY(-100px); }
        }

        @keyframes sparkle {
          0% { opacity: 0; transform: scale(0) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.2) rotate(180deg); }
          100% { opacity: 0; transform: scale(0) rotate(360deg); }
        }

        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        @keyframes bloom {
          0% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); opacity: 1; }
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
