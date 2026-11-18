import React, { useState, useEffect } from 'react';

export default function Countdown({ targetDate }) {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
    }
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      expired: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [pulseSec, setPulseSec] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
      setPulseSec((prev) => !prev);
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: 'DAYS', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'HOURS', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'MINUTES', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'SECONDS', value: String(timeLeft.seconds).padStart(2, '0'), isSec: true },
  ];

  return (
    <div className="w-full max-w-xl mx-auto my-6 sm:my-8">
      <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-6">
        {units.map((unit, index) => (
          <div key={unit.label} className="flex flex-col items-center">
            {/* Countdown card */}
            <div
              className={`relative w-16 sm:w-24 md:w-28 h-20 sm:h-28 md:h-32 rounded-xl sm:rounded-2xl bg-space-800/80 border border-white/10 backdrop-blur-md flex flex-col items-center justify-center shadow-lg transition-all duration-300 ${
                unit.isSec
                  ? 'border-brand-magenta/40 shadow-neon-purple'
                  : 'hover:border-brand-teal/40'
              }`}
            >
              {/* Top ambient highlight */}
              <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent rounded-t-xl sm:rounded-t-2xl pointer-events-none" />

              {/* Center dividing seam */}
              <div className="absolute inset-x-0 top-1/2 h-[1px] bg-black/40 shadow-sm pointer-events-none" />

              {/* Digit */}
              <span
                className={`relative font-orbitron font-extrabold text-2xl sm:text-4xl md:text-5xl tracking-tight transition-transform duration-200 ${
                  unit.isSec && pulseSec ? 'scale-105 text-brand-amber text-glow-amber' : 'text-white'
                }`}
              >
                {unit.value}
              </span>

              {/* Subtle corner pins */}
              <div className="absolute top-1.5 left-1.5 w-1 h-1 rounded-full bg-brand-teal/50" />
              <div className="absolute top-1.5 right-1.5 w-1 h-1 rounded-full bg-brand-teal/50" />
            </div>

            {/* Label */}
            <span className="mt-2 text-[10px] sm:text-xs font-mono font-bold tracking-widest text-slate-400">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

