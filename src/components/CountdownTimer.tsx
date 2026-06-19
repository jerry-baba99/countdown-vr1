import { useState, useEffect } from 'react';
import { CountdownTime } from '../types';

interface CountdownTimerProps {
  onTapForMore: () => void;
}

export default function CountdownTimer({ onTapForMore }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCompleted: false,
  });

  const [targetYear, setTargetYear] = useState<number>(2026);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      
      // Target is always July 18th
      let year = 2026;
      let targetDate = new Date(`${year}-07-18T00:00:00`);
      
      // If the current date is past July 18, 2026, rollover to keep the timer ticking indefinitely
      if (now.getTime() > targetDate.getTime()) {
        year = now.getFullYear();
        targetDate = new Date(`${year}-07-18T00:00:00`);
        
        // If we are past July 18th of current year, look to next year
        if (now.getTime() > targetDate.getTime()) {
          year += 1;
          targetDate = new Date(`${year}-07-18T00:00:00`);
        }
      }

      setTargetYear(year);

      const difference = targetDate.getTime() - now.getTime();
      
      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isCompleted: true,
        });
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({
          days,
          hours,
          minutes,
          seconds,
          isCompleted: false,
        });
      }
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center z-10 select-none">
      {/* Whimsical Main Title */}
      <h1 className="font-story text-6xl md:text-8xl text-rose-500 font-bold mb-4 animate-float-slow text-glow-pink">
        Suruchi's Special Day
      </h1>
      
      <p className="font-shadows text-2xl md:text-3xl text-rose-400 font-medium mb-12 max-w-lg leading-relaxed">
        Counting down every heartbeat, every second, until your beautiful day...
      </p>

      {/* Countdown Grid */}
      <div className="grid grid-cols-4 gap-3 md:gap-6 mb-16 max-w-2xl w-full">
        {timeBlocks.map((block) => (
          <div
            key={block.label}
            className="flex flex-col items-center justify-center p-3 md:p-6 bg-white/78 backdrop-blur-md rounded-2xl md:rounded-3xl border border-rose-100 shadow-lg card-glow-pink scale-95 transition-all duration-300 hover:scale-100 relative group overflow-hidden"
          >
            {/* Subtle floating glow in card background */}
            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-rose-400 via-pink-400 to-rose-400 opacity-60"></div>
            
            <span className="font-mono text-3xl md:text-6xl font-bold bg-gradient-to-br from-rose-500 to-pink-500 bg-clip-text text-transparent">
              {String(block.value).padStart(2, '0')}
            </span>
            <span className="text-xs md:text-sm font-semibold tracking-wider text-rose-400/90 uppercase mt-2">
              {block.label}
            </span>
          </div>
        ))}
      </div>

      {/* Target Date Reminder */}
      <div className="font-sans text-xs md:text-sm font-medium text-rose-400/80 bg-rose-50/50 backdrop-blur-sm px-4 py-2 rounded-full border border-rose-100/55 mb-12">
        ✨ July 18, {targetYear} Celebration Countdown ✨
      </div>

      {/* Pulsing Interactive Tap Anchor */}
      <div className="flex flex-col items-center gap-3">
        <span className="font-shadows text-xl md:text-2xl text-rose-500 animate-pulse-slow">
          A special surprise awaits... Tap below for more
        </span>
        
        <button
          onClick={onTapForMore}
          className="relative px-8 py-4 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 text-white rounded-full text-lg font-bold shadow-xl transition-all duration-300 transform active:scale-95 hover:scale-105 hover:shadow-rose-300/50 cursor-pointer overflow-hidden group"
        >
          {/* Heart Beat Pulse Icon Decoration */}
          <div className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
          <span className="flex items-center gap-2">
            Unwrap Heartbeat surprise
            <svg
              className="w-5 h-5 animate-heartbeat"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
}
