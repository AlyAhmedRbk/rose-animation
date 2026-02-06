import { useState, useEffect, useRef } from 'react';

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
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

  useEffect(() => {
    const valentinesDay = new Date('2026-02-14T00:00:00');

    const updateCountdown = () => {
      const now = new Date();
      const difference = valentinesDay - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days, emoji: '📅' },
    { label: 'Hours', value: timeLeft.hours, emoji: '⏰' },
    { label: 'Minutes', value: timeLeft.minutes, emoji: '⏱️' },
    { label: 'Seconds', value: timeLeft.seconds, emoji: '💓' },
  ];

  const valentineWeek = [
    { day: '7 Feb', name: 'Rose Day', emoji: '🌹', message: 'Express your love' },
    { day: '8 Feb', name: 'Propose Day', emoji: '💍', message: 'Pop the question' },
    { day: '9 Feb', name: 'Chocolate Day', emoji: '🍫', message: 'Sweet gestures' },
    { day: '10 Feb', name: 'Teddy Day', emoji: '🧸', message: 'Soft & cuddly' },
    { day: '11 Feb', name: 'Promise Day', emoji: '🤝', message: 'Commitment' },
    { day: '12 Feb', name: 'Hug Day', emoji: '🤗', message: 'Warm embrace' },
    { day: '13 Feb', name: 'Kiss Day', emoji: '💋', message: 'Sealed with love' },
    { day: '14 Feb', name: "Valentine's", emoji: '💝', message: 'Day of Love' },
  ];

  return (
    <section ref={sectionRef} className="relative py-24 px-4 overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl">
          <div className="absolute inset-0 bg-gradient-radial from-rose-500/10 via-transparent to-transparent" />
        </div>
      </div>

      {/* Floating hearts */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `love-float ${5 + Math.random() * 5}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          >
            <span className="text-4xl">{'❤️💕💖'[i % 3]}</span>
          </div>
        ))}
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-rose-400 text-sm tracking-[0.3em] uppercase">Time Until Love</span>
          <h2
            className="text-5xl md:text-6xl lg:text-7xl mt-4 gradient-text"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            Countdown to Valentine's
          </h2>
          <p className="text-rose-200/70 text-lg mt-4">February 14, 2026</p>
          <div className="text-6xl mt-6 heartbeat">💘</div>
        </div>

        {/* Countdown boxes */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {timeUnits.map((unit, index) => (
            <div
              key={unit.label}
              className="group glass-strong rounded-3xl p-6 md:p-8 text-center hover:scale-105 transition-all duration-300 love-glow"
            >
              {/* Emoji */}
              <div className="text-2xl mb-2 group-hover:scale-125 transition-transform">
                {unit.emoji}
              </div>

              {/* Value */}
              <div
                className="text-5xl md:text-7xl font-bold mb-2"
                style={{
                  background: 'linear-gradient(135deg, #fff 0%, #ff9ec4 50%, #ff1a5c 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {String(unit.value).padStart(2, '0')}
              </div>

              {/* Label */}
              <div className="text-rose-300 text-sm uppercase tracking-widest">
                {unit.label}
              </div>
            </div>
          ))}
        </div>

        {/* Romantic message */}
        <div className={`text-center mb-16 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block glass-strong rounded-3xl px-10 py-8 love-glow">
            <p className="text-2xl md:text-3xl text-rose-100 font-elegant italic">
              "Every heartbeat brings us closer to
              <span className="gradient-text font-semibold"> celebrating our love</span>"
            </p>
            <div className="flex justify-center gap-2 mt-4">
              {['💕', '🌹', '💖', '🌹', '💕'].map((emoji, i) => (
                <span
                  key={i}
                  className="text-xl heart-float"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  {emoji}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Valentine's week */}
        <div className={`transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3
            className="text-center text-3xl md:text-4xl mb-10 gradient-text"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            Valentine's Week of Love
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {valentineWeek.map((item, index) => (
              <div
                key={item.day}
                className="group glass rounded-2xl p-5 text-center cursor-pointer hover:scale-105 transition-all duration-300 hover:love-glow"
              >
                {/* Emoji */}
                <div className="text-4xl mb-3 group-hover:scale-125 transition-transform heart-float" style={{ animationDelay: `${index * 0.1}s` }}>
                  {item.emoji}
                </div>

                {/* Name */}
                <div className="text-lg font-semibold text-white mb-1">{item.name}</div>

                {/* Date */}
                <div className="text-rose-400 text-sm mb-2">{item.day}</div>

                {/* Message - shown on hover */}
                <div className="text-rose-300/70 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.message}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom decoration */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="heart-divider max-w-md mx-auto">
            <span className="text-3xl heartbeat">❤️</span>
          </div>
          <p className="text-rose-300/60 mt-4 font-elegant italic">
            Love is timeless, but every moment counts
          </p>
        </div>
      </div>
    </section>
  );
};

export default Countdown;
