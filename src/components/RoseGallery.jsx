import { useState, useEffect, useRef } from 'react';

const roses = [
  {
    id: 1,
    name: 'Red Rose',
    meaning: 'Deep Love & Passion',
    message: 'I love you with all my heart',
    color: 'from-red-500 to-rose-700',
    emoji: '🌹',
    bgGlow: 'rgba(239, 68, 68, 0.3)',
  },
  {
    id: 2,
    name: 'Pink Rose',
    meaning: 'Grace & Admiration',
    message: 'You are truly wonderful',
    color: 'from-pink-400 to-rose-500',
    emoji: '🌸',
    bgGlow: 'rgba(236, 72, 153, 0.3)',
  },
  {
    id: 3,
    name: 'White Rose',
    meaning: 'Pure & Eternal Love',
    message: 'My love for you is pure',
    color: 'from-gray-100 to-white',
    emoji: '🤍',
    bgGlow: 'rgba(255, 255, 255, 0.2)',
  },
  {
    id: 4,
    name: 'Yellow Rose',
    meaning: 'Friendship & Joy',
    message: 'You bring sunshine to my life',
    color: 'from-yellow-300 to-amber-500',
    emoji: '💛',
    bgGlow: 'rgba(234, 179, 8, 0.3)',
  },
  {
    id: 5,
    name: 'Orange Rose',
    meaning: 'Desire & Enthusiasm',
    message: 'I am fascinated by you',
    color: 'from-orange-400 to-red-500',
    emoji: '🧡',
    bgGlow: 'rgba(249, 115, 22, 0.3)',
  },
  {
    id: 6,
    name: 'Lavender Rose',
    meaning: 'Love at First Sight',
    message: 'You enchant me completely',
    color: 'from-purple-400 to-pink-500',
    emoji: '💜',
    bgGlow: 'rgba(168, 85, 247, 0.3)',
  },
];

const RoseGallery = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedRose, setSelectedRose] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-4 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute text-6xl opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `love-float ${5 + i}s ease-in-out infinite`,
            }}
          >
            🌹
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-rose-400 text-sm tracking-[0.3em] uppercase">Choose Your Message</span>
          <h2
            className="text-5xl md:text-6xl lg:text-7xl mt-4 gradient-text"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            The Language of Roses
          </h2>
          <p className="text-rose-200/70 text-lg mt-4 max-w-2xl mx-auto">
            Every rose color carries a unique message. Choose the one that speaks your heart.
          </p>
        </div>

        {/* Rose grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {roses.map((rose, index) => (
            <div
              key={rose.id}
              className={`group relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredId(rose.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setSelectedRose(rose)}
            >
              <div className="relative glass rounded-3xl overflow-hidden cursor-pointer transform transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                {/* Glow effect */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${hoveredId === rose.id ? 'opacity-100' : 'opacity-0'}`}
                  style={{
                    background: `radial-gradient(circle at center, ${rose.bgGlow} 0%, transparent 70%)`,
                  }}
                />

                {/* Card content */}
                <div className="relative p-8 text-center">
                  {/* Rose emoji with animation */}
                  <div className="relative inline-block mb-6">
                    <div className={`text-7xl transition-transform duration-500 ${hoveredId === rose.id ? 'scale-110' : ''}`}>
                      {rose.emoji}
                    </div>
                    {/* Sparkle on hover */}
                    {hoveredId === rose.id && (
                      <>
                        <span className="absolute -top-2 -right-2 text-xl animate-ping">✨</span>
                        <span className="absolute -bottom-2 -left-2 text-xl animate-ping" style={{ animationDelay: '0.5s' }}>✨</span>
                      </>
                    )}
                  </div>

                  {/* Rose name */}
                  <h3 className="text-2xl font-bold text-white mb-2">{rose.name}</h3>

                  {/* Meaning */}
                  <p className={`text-lg mb-4 transition-colors duration-300 ${hoveredId === rose.id ? 'text-rose-300' : 'text-rose-400'}`}>
                    {rose.meaning}
                  </p>

                  {/* Message - shown on hover */}
                  <div className={`overflow-hidden transition-all duration-500 ${hoveredId === rose.id ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="text-rose-200/70 italic text-sm">"{rose.message}"</p>
                  </div>

                  {/* Gradient line */}
                  <div className={`h-1 bg-gradient-to-r ${rose.color} rounded-full mt-4 transition-all duration-500 mx-auto ${hoveredId === rose.id ? 'w-full' : 'w-0'}`} />
                </div>

                {/* Corner decoration */}
                <div className="absolute top-4 right-4 text-xl opacity-50 heart-float">
                  💕
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Send rose CTA */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-rose-200/70 mb-6 text-lg">Select a rose and send it with love</p>
          <button className="group px-10 py-4 btn-romantic text-white text-lg font-medium rounded-full relative overflow-hidden">
            <span className="relative z-10 flex items-center justify-center gap-3">
              <span>Send a Rose</span>
              <span className="text-2xl group-hover:rotate-12 transition-transform">🌹</span>
            </span>
          </button>
        </div>
      </div>

      {/* Selected rose modal */}
      {selectedRose && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedRose(null)}
        >
          <div
            className="glass-strong rounded-3xl p-8 max-w-md w-full text-center love-glow transform animate-bounce-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-8xl mb-6 heartbeat">{selectedRose.emoji}</div>
            <h3 className="text-3xl font-bold text-white mb-2">{selectedRose.name}</h3>
            <p className="text-rose-400 text-xl mb-4">{selectedRose.meaning}</p>
            <p className="text-rose-200 text-lg italic mb-6">"{selectedRose.message}"</p>
            <button
              className="px-8 py-3 btn-romantic text-white rounded-full"
              onClick={() => setSelectedRose(null)}
            >
              Send This Rose 💕
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes bounce-in {
          0% { transform: scale(0.5); opacity: 0; }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-bounce-in {
          animation: bounce-in 0.5s ease-out;
        }
      `}</style>
    </section>
  );
};

export default RoseGallery;
