import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FloatingHeart } from '../types';

export default function FloatingHearts({ count = 18 }: { count?: number }) {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  useEffect(() => {
    // Generate initial cute floating hearts with soft, lovely pastel colors
    const colors = [
      'rgba(244, 63, 94, 0.45)',  // Rose pink
      'rgba(251, 113, 133, 0.4)',  // Rose pastel
      'rgba(244, 114, 182, 0.35)', // Light pink
      'rgba(253, 164, 186, 0.45)', // Cotton candy
      'rgba(254, 205, 211, 0.5)',  // Very soft rose
      'rgba(217, 70, 239, 0.25)',  // Fuchsia glow
    ];

    const initialHearts: FloatingHeart[] = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage x
      y: Math.random() * 100 + 100, // start below or throughout
      size: Math.random() * 24 + 12, // size in pixels
      speed: Math.random() * 1.5 + 0.6,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    setHearts(initialHearts);

    // Keep animate/spawn hearts periodically so they float upwards infinitely
    const interval = setInterval(() => {
      setHearts((prevHearts) =>
        prevHearts.map((heart) => {
          let nextY = heart.y - heart.speed;
          let nextX = heart.x + Math.sin(nextY / 20) * 0.15; // smooth wave drift

          // Reset if it floats above screen
          if (nextY < -10) {
            nextY = 110;
            nextX = Math.random() * 100;
          }

          return {
            ...heart,
            x: nextX,
            y: nextY,
          };
        })
      );
    }, 40);

    return () => clearInterval(interval);
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      <AnimatePresence>
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute"
            style={{
              left: `${heart.x}%`,
              top: `${heart.y}%`,
              width: `${heart.size}px`,
              height: `${heart.size}px`,
              color: heart.color,
              filter: 'drop-shadow(0 0 4px rgba(244, 63, 94, 0.15))',
            }}
          >
            {/* Elegant SVG Heart Shape */}
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-full h-full animate-float-medium"
              style={{
                animationDelay: `${heart.id * 0.3}s`,
                animationDuration: `${5 + (heart.id % 5)}s`,
              }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
