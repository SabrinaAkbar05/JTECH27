import React, { useState, useEffect, useCallback } from 'react';

export default function Countdown({ targetDate }) {
  const calculateTimeLeft = useCallback(() => {
    const difference = +new Date(targetDate) - +new Date();
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }, [targetDate]);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  const units = [
    { label: 'DAYS', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'HOURS', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'MINS', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'SECS', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <div className="w-full max-w-lg mx-auto my-7">
      <div className="rounded-2xl bg-[#220d2c]/70 border border-white/12 backdrop-blur-md px-5 sm:px-8 py-5 shadow-xl">
        <div className="grid grid-cols-4 items-center gap-2 sm:gap-4">
          {units.map((unit, idx) => (
            <div key={unit.label} className="relative flex flex-col items-center justify-center">
              <span className="font-display font-extrabold text-3xl sm:text-5xl text-white tabular-nums leading-none">
                {unit.value}
              </span>
              <span className="mt-2 text-[10px] sm:text-xs font-semibold tracking-widest text-fuchsia-300/80">
                {unit.label}
              </span>
              {idx < units.length - 1 && (
                <span
                  className="hidden sm:block absolute -right-2.5 top-2 font-display font-bold text-2xl text-fuchsia-400/70 select-none"
                  aria-hidden="true"
                >
                  :
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
