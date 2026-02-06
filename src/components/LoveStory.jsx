import { useState, useEffect, useRef } from 'react';

const LoveStory = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-4 overflow-hidden">
      {/* Background ambient */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-rose-400 text-sm tracking-[0.3em] uppercase">Our Beautiful Journey</span>
          <h2
            className="text-5xl md:text-6xl lg:text-7xl mt-4 gradient-text"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            A Love Story
          </h2>
        </div>

        {/* Love story content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image/Heart */}
          <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Glowing background */}
              <div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 to-pink-500/20 rounded-full blur-3xl" />

              {/* Heart frame */}
              <div className="relative glass-strong rounded-3xl p-8 love-glow overflow-hidden">
                {/* Decorative hearts inside */}
                <div className="absolute top-4 right-4 text-2xl heart-float">💕</div>
                <div className="absolute bottom-4 left-4 text-2xl heart-float" style={{ animationDelay: '1s' }}>💖</div>

                {/* Main romantic image placeholder with hearts */}
                <div className="relative aspect-square rounded-2xl bg-gradient-to-br from-rose-900/50 to-pink-900/50 flex items-center justify-center overflow-hidden">
                  {/* Beautiful heart composition */}
                  <div className="text-center">
                    <div className="relative">
                      <span className="text-8xl md:text-9xl heartbeat">❤️</span>
                      <div className="absolute -top-4 -right-4 text-4xl heart-float">💕</div>
                      <div className="absolute -bottom-4 -left-4 text-4xl heart-float" style={{ animationDelay: '0.5s' }}>💗</div>
                    </div>
                    <p className="mt-4 text-rose-200 text-lg font-elegant italic">Two Souls, One Heart</p>
                  </div>

                  {/* Floating roses */}
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute text-3xl"
                      style={{
                        top: `${20 + Math.random() * 60}%`,
                        left: `${10 + Math.random() * 80}%`,
                        animation: `love-float ${4 + i * 0.5}s ease-in-out infinite`,
                        animationDelay: `${i * 0.3}s`,
                        opacity: 0.7,
                      }}
                    >
                      🌹
                    </div>
                  ))}
                </div>
              </div>

              {/* Orbiting elements */}
              <div className="absolute inset-0 animate-spin" style={{ animationDuration: '20s' }}>
                <span className="absolute top-0 left-1/2 -translate-x-1/2 text-2xl">✨</span>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-2xl">🌹</span>
                <span className="absolute left-0 top-1/2 -translate-y-1/2 text-2xl">💖</span>
                <span className="absolute right-0 top-1/2 -translate-y-1/2 text-2xl">💕</span>
              </div>
            </div>
          </div>

          {/* Right - Story text */}
          <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="space-y-6">
              {/* Quote */}
              <blockquote className="text-3xl md:text-4xl text-rose-100 font-elegant italic leading-relaxed">
                "Love is not about how many days, months, or years you have been together.
                <span className="text-rose-400"> Love is about how much you love each other every single day.</span>"
              </blockquote>

              {/* Divider */}
              <div className="heart-divider py-4">
                <span className="text-2xl">💝</span>
              </div>

              {/* Story paragraphs */}
              <p className="text-rose-200/80 text-lg leading-relaxed">
                Every love story is beautiful, but ours is my favorite. From the first glance to this moment,
                every second spent together has been a blessing wrapped in happiness.
              </p>

              <p className="text-rose-200/80 text-lg leading-relaxed">
                Like roses that bloom in spring, our love grows stronger with each passing day.
                You are not just my Valentine, you are my forever.
              </p>

              {/* Love stats */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                {[
                  { emoji: '❤️', label: 'Infinite', sublabel: 'Love' },
                  { emoji: '🌹', label: 'Eternal', sublabel: 'Roses' },
                  { emoji: '💕', label: 'Forever', sublabel: 'Together' },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="text-center glass rounded-xl p-4 hover:scale-105 transition-transform duration-300"
                  >
                    <div className="text-3xl mb-2 heart-float" style={{ animationDelay: `${i * 0.3}s` }}>
                      {stat.emoji}
                    </div>
                    <div className="text-rose-100 font-semibold">{stat.label}</div>
                    <div className="text-rose-300/60 text-sm">{stat.sublabel}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom decorative element */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-4 glass-strong px-8 py-4 rounded-full">
            <span className="text-2xl">💑</span>
            <span className="text-rose-200 font-elegant text-xl italic">Together is the most beautiful place to be</span>
            <span className="text-2xl">💑</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoveStory;
