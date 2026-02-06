import { useEffect, useState } from 'react';

const FallingPetals = () => {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const createPetal = () => {
      const id = Date.now() + Math.random();
      const left = Math.random() * 100;
      const animationDuration = 8 + Math.random() * 10;
      const swayDuration = 3 + Math.random() * 4;
      const size = 20 + Math.random() * 30;
      const delay = Math.random() * 2;
      const petalType = Math.floor(Math.random() * 3);

      return {
        id,
        left,
        animationDuration,
        swayDuration,
        size,
        delay,
        petalType,
      };
    };

    const initialPetals = Array.from({ length: 20 }, createPetal);
    setPetals(initialPetals);

    const interval = setInterval(() => {
      setPetals((prev) => {
        const newPetals = prev.filter((p) => Date.now() - p.id < 18000);
        return [...newPetals, createPetal()];
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  const getPetalSVG = (type, size) => {
    const colors = ['#E11D48', '#FB7185', '#FDA4AF', '#BE123C'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    switch (type) {
      case 0:
        return (
          <svg width={size} height={size} viewBox="0 0 50 50">
            <ellipse
              cx="25"
              cy="25"
              rx="20"
              ry="12"
              fill={color}
              opacity="0.9"
              transform="rotate(-30 25 25)"
            />
          </svg>
        );
      case 1:
        return (
          <svg width={size} height={size} viewBox="0 0 50 50">
            <path
              d="M25 5 C35 15, 45 25, 25 45 C5 25, 15 15, 25 5"
              fill={color}
              opacity="0.85"
            />
          </svg>
        );
      case 2:
        return (
          <svg width={size} height={size} viewBox="0 0 50 50">
            <circle cx="25" cy="20" r="15" fill={color} opacity="0.8" />
            <ellipse cx="25" cy="35" rx="8" ry="12" fill={color} opacity="0.8" />
          </svg>
        );
      default:
        return (
          <svg width={size} height={size} viewBox="0 0 50 50">
            <ellipse cx="25" cy="25" rx="18" ry="10" fill={color} opacity="0.9" />
          </svg>
        );
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="petal absolute"
          style={{
            left: `${petal.left}%`,
            top: '-50px',
            animationDuration: `${petal.animationDuration}s, ${petal.swayDuration}s`,
            animationDelay: `${petal.delay}s`,
          }}
        >
          {getPetalSVG(petal.petalType, petal.size)}
        </div>
      ))}
    </div>
  );
};

export default FallingPetals;
