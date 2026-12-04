import React, { useState, useEffect } from 'react';
import { Clock, Sparkles } from 'lucide-react';

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Exact target locked strictly to Indian Standard Time (IST, UTC+05:30)
    const calculateTargetDate = () => {
      const now = new Date();
      let targetYear = 2026;
      // 5:00 PM IST is 17:00:00+05:30
      let target = new Date(`${targetYear}-12-27T17:00:00+05:30`);

      if (now.getTime() > target.getTime()) {
        target = new Date(`${targetYear + 1}-12-27T17:00:00+05:30`);
      }
      return target;
    };

    const targetDate = calculateTargetDate();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate.getTime() - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section className="py-24 bg-transparent relative overflow-hidden text-center">
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        
        {/* Festive Badge (Soft, borderless) */}
        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/90 shadow-sm text-amber-950 text-xs font-mono uppercase tracking-[0.2em] mb-4">
          <Sparkles className="w-4 h-4 text-amber-600 animate-spin" style={{ animationDuration: '6s' }} />
          <span className="font-bold">Counting Down to 27th December, 5:00 PM IST</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#291a10] font-normal mb-3">
          Every Second Closer to the <span className="font-serif italic royal-gold-text font-bold">Grand Celebration</span>
        </h2>

        <p className="text-stone-700 text-sm sm:text-base font-serif font-normal max-w-xl mx-auto mb-12">
          Every moment brings us closer to celebrating twenty-five glorious years of companionship, laughter, and lifelong devotion.
        </p>

        {/* 4 Clean Borderless Countdown Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto">
          {timeUnits.map((unit) => (
            <div
              key={unit.label}
              className="bg-white p-6 sm:p-7 rounded-3xl shadow-[0_12px_30px_rgba(41,26,16,0.07)] flex flex-col items-center justify-center text-center transition-transform hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(41,26,16,0.12)]"
            >
              <span className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold royal-gold-text tracking-tight">
                {String(unit.value).padStart(2, '0')}
              </span>
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.25em] text-amber-900 font-bold mt-2">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CountdownTimer;
