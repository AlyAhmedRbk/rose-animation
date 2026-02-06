import { useState, useEffect, useRef } from 'react';

const poems = [
  {
    title: "My Heart's Desire",
    lines: [
      "In the garden of my heart, you bloom",
      "Like a rose in eternal June",
      "Your love, a fragrance so divine",
      "Forever yours, forever mine"
    ],
    author: "For You"
  },
  {
    title: "Eternal Love",
    lines: [
      "Stars may fade, the moon may wane",
      "But my love for you will remain",
      "Through storms and sunshine, day and night",
      "You are my heart's eternal light"
    ],
    author: "With Love"
  },
  {
    title: "My Valentine",
    lines: [
      "Every beat of my heart whispers your name",
      "Every rose I see reminds me the same",
      "That loving you is my sweetest art",
      "You're forever etched upon my heart"
    ],
    author: "Always Yours"
  }
];

const quotes = [
  { text: "I love you not only for what you are, but for what I am when I am with you.", author: "Roy Croft" },
  { text: "In all the world, there is no heart for me like yours.", author: "Maya Angelou" },
  { text: "You are my sun, my moon, and all my stars.", author: "E.E. Cummings" },
  { text: "I have found the one whom my soul loves.", author: "Song of Solomon" },
  { text: "Whatever our souls are made of, his and mine are the same.", author: "Emily Brontë" },
];

const LoveMessages = () => {
  const [activePoem, setActivePoem] = useState(0);
  const [activeQuote, setActiveQuote] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState('');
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

  useEffect(() => {
    const quoteInterval = setInterval(() => {
      setActiveQuote((prev) => (prev + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(quoteInterval);
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-4 overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-gradient-radial from-rose-500/10 via-transparent to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-rose-400 text-sm tracking-[0.3em] uppercase">Express Your Heart</span>
          <h2
            className="text-5xl md:text-6xl lg:text-7xl mt-4 gradient-text"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            Words of Love
          </h2>
        </div>

        {/* Quote carousel */}
        <div className={`mb-16 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="glass-strong rounded-3xl p-8 md:p-12 max-w-4xl mx-auto relative overflow-hidden love-glow">
            {/* Decorative elements */}
            <div className="absolute top-6 left-6 text-5xl opacity-20 text-rose-400">"</div>
            <div className="absolute bottom-6 right-6 text-5xl opacity-20 text-rose-400 rotate-180">"</div>

            {/* Quote content */}
            <div className="text-center relative z-10">
              <p
                key={activeQuote}
                className="text-2xl md:text-3xl text-rose-100 font-elegant italic leading-relaxed mb-6"
                style={{ animation: 'fade-in-up 0.6s ease-out' }}
              >
                {quotes[activeQuote].text}
              </p>
              <p className="text-rose-400">— {quotes[activeQuote].author}</p>
            </div>

            {/* Navigation dots */}
            <div className="flex justify-center gap-2 mt-8">
              {quotes.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveQuote(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === activeQuote ? 'w-8 bg-rose-500' : 'w-2 bg-rose-500/30 hover:bg-rose-500/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Poetry cards */}
        <div className={`mb-16 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-center text-2xl text-rose-200 mb-8 font-elegant">Love Poems</h3>

          <div className="grid md:grid-cols-3 gap-6">
            {poems.map((poem, index) => (
              <div
                key={index}
                className={`group cursor-pointer transition-all duration-500 ${
                  activePoem === index ? 'scale-105' : 'hover:scale-102'
                }`}
                onClick={() => setActivePoem(index)}
              >
                <div className={`glass rounded-2xl p-6 h-full transition-all duration-300 ${
                  activePoem === index ? 'love-glow border-rose-500/50' : 'hover:border-rose-500/30'
                }`}>
                  {/* Poem header */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">📜</span>
                    <h4 className="text-xl text-rose-100 font-semibold">{poem.title}</h4>
                  </div>

                  {/* Poem lines */}
                  <div className="space-y-2 mb-4">
                    {poem.lines.map((line, i) => (
                      <p
                        key={i}
                        className="text-rose-200/70 font-elegant italic text-lg"
                        style={{
                          opacity: activePoem === index ? 1 : 0.7,
                          transition: 'opacity 0.3s',
                          transitionDelay: `${i * 0.1}s`,
                        }}
                      >
                        {line}
                      </p>
                    ))}
                  </div>

                  {/* Author */}
                  <p className="text-rose-400 text-sm text-right">— {poem.author}</p>

                  {/* Decorative heart */}
                  <div className={`absolute -bottom-2 -right-2 text-4xl transition-all duration-300 ${
                    activePoem === index ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                  }`}>
                    💕
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Write your own love message */}
        <div className={`transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-2xl mx-auto">
            <div className="glass-strong rounded-3xl p-8 text-center love-glow">
              {/* Header */}
              <div className="text-5xl mb-4 heart-float">💌</div>
              <h3
                className="text-3xl md:text-4xl mb-2 gradient-text"
                style={{ fontFamily: "'Great Vibes', cursive" }}
              >
                Write Your Love Letter
              </h3>
              <p className="text-rose-300/70 mb-6">Pour your heart onto paper, let your love flow...</p>

              {/* Text area */}
              <div className="relative mb-6">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="My dearest love,

Every moment with you feels like a beautiful dream I never want to wake from..."
                  className="w-full h-48 bg-black/30 border border-rose-500/20 rounded-2xl p-6 text-rose-100 placeholder-rose-300/40 focus:outline-none focus:border-rose-500/50 resize-none font-elegant text-lg transition-all duration-300"
                />
                {/* Decorative corner */}
                <div className="absolute top-3 right-3 text-xl opacity-50">✨</div>
              </div>

              {/* Send button */}
              <button className="group px-8 py-4 btn-romantic text-white text-lg font-medium rounded-full relative overflow-hidden">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Send with Love
                  <span className="text-xl group-hover:animate-bounce">💕</span>
                </span>
              </button>

              {/* Decorative roses */}
              <div className="flex justify-center gap-2 mt-6">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className="text-2xl"
                    style={{
                      animation: 'bloom 1s ease-out forwards',
                      animationDelay: `${i * 0.1}s`,
                      opacity: 0,
                    }}
                  >
                    🌹
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoveMessages;
