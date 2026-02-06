const Footer = () => {
  return (
    <footer className="relative py-16 px-4 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute text-4xl"
            style={{
              left: `${i * 10 + 5}%`,
              animation: `love-float ${5 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          >
            {['💕', '🐼', '💖'][i % 3]}
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Main content card */}
        <div className="glass-strong rounded-3xl p-10 text-center love-glow mb-10">
          {/* Logo */}
          <div className="flex justify-center items-center gap-3 mb-6">
            <span className="text-4xl heart-float">🐼</span>
            <span
              className="text-4xl font-bold gradient-text"
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              Valentine Panda
            </span>
            <span className="text-4xl heart-float" style={{ animationDelay: '0.5s' }}>💕</span>
          </div>

          {/* Message */}
          <h3
            className="text-3xl md:text-4xl mb-4 text-rose-100"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            Made with Love
          </h3>
          <p className="text-rose-200/80 text-lg mb-6 max-w-xl mx-auto font-elegant italic">
            May your life be filled with the fragrance of roses,
            the warmth of love, and the joy of beautiful moments together.
          </p>

          {/* Big heart */}
          <div className="text-5xl heartbeat mb-6">❤️</div>

          {/* Social hearts */}
          <div className="flex justify-center gap-4">
            {['💌', '💕', '💝', '💗', '💖'].map((emoji, i) => (
              <button
                key={i}
                className="w-12 h-12 glass rounded-full flex items-center justify-center text-xl hover:scale-110 transition-all duration-300 hover:bg-rose-500/20"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom section */}
        <div className="text-center">
          {/* Rose row */}
          <div className="flex justify-center gap-2 mb-6">
            {[...Array(7)].map((_, i) => (
              <span
                key={i}
                className="text-2xl"
                style={{
                  animation: 'bloom 1s ease-out forwards',
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                🌹
              </span>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-rose-300/50 text-sm">
            © 2026 Happy Valentine Day Panda 🐼
          </p>
          <p className="text-rose-400/40 text-xs mt-2">
            Spread panda love everywhere you go 🐼💕
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
