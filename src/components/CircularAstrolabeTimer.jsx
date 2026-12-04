import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Disc } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CircularAstrolabeTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const sectionRef = useRef(null);
  const gear1Ref = useRef(null);
  const gear2Ref = useRef(null);
  const gear3Ref = useRef(null);

  useEffect(() => {
    const calculateTargetDate = () => {
      const now = new Date();
      let targetYear = now.getFullYear();
      let target = new Date(targetYear, 11, 27, 17, 0, 0); // 27 Dec 5:00 PM

      if (now.getTime() > target.getTime()) {
        target = new Date(targetYear + 1, 11, 27, 17, 0, 0);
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
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const g1 = gear1Ref.current;
    const g2 = gear2Ref.current;
    const g3 = gear3Ref.current;

    if (!section || !g1 || !g2 || !g3) return;

    const ctx = gsap.context(() => {
      gsap.to(g1, {
        rotation: 360,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to(g2, {
        rotation: -360,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      gsap.to(g3, {
        rotation: 720,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-[#1e0208] relative overflow-hidden border-y border-[#d4af37]/40 flex flex-col items-center justify-center text-center"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#d4af37]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 relative z-10 w-full flex flex-col items-center">
        {/* Header */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#3d0615] border border-[#d4af37] text-[#fef08a] text-xs font-mono uppercase tracking-[0.25em] mb-4 font-bold shadow-md">
          <Clock className="w-3.5 h-3.5 text-[#d4af37] animate-spin-slow" />
          <span>Circular Astrolabe Due Date Clock</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl text-white font-normal mb-3">
          Ticking Down to <span className="gold-foil-text italic font-serif">27th December, 5:00 PM</span>
        </h2>
        <p className="text-amber-100/80 font-serif text-sm sm:text-base max-w-xl mx-auto mb-10 font-light">
          An authentic mechanical astronomical countdown to the moment we welcome all guests at Bhakat Lodge, Midnapore.
        </p>

        {/* =========================================================================
            CIRCULAR ASTRONOMICAL GEAR MECHANISM
            ========================================================================= */}
        <div className="relative w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] flex items-center justify-center my-4 select-none">
          
          {/* Gear 1: Outer Days Gear */}
          <div
            ref={gear1Ref}
            className="absolute inset-0 rounded-full border-2 border-[#d4af37]/40 border-t-[#fef08a] border-b-[#fef08a] flex items-center justify-center will-change-transform shadow-[0_0_30px_rgba(212,175,55,0.2)]"
          >
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <span
                key={deg}
                style={{ transform: `rotate(${deg}deg) translateY(-218px)` }}
                className="absolute text-[9px] font-mono font-bold text-[#d4af37] uppercase"
              >
                ⚙
              </span>
            ))}
          </div>

          {/* Gear 2: Middle Hours Gear Counter-Rotating */}
          <div
            ref={gear2Ref}
            className="absolute inset-8 rounded-full border-2 border-dashed border-[#f5d77f]/50 flex items-center justify-center will-change-transform"
          >
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <span
                key={deg}
                style={{ transform: `rotate(${deg}deg) translateY(-185px)` }}
                className="absolute text-xs text-[#fef08a]"
              >
                ✦
              </span>
            ))}
          </div>

          {/* Gear 3: Inner Minutes Ring */}
          <div
            ref={gear3Ref}
            className="absolute inset-16 rounded-full border border-dotted border-[#d4af37]/60 will-change-transform"
          />

          {/* Live Seconds Indicator Ring (Actively rotating in real time) */}
          <div
            className="absolute inset-20 rounded-full border border-[#fef08a]/80 animate-[spin_60s_linear_infinite]"
          >
            <div className="w-3 h-3 rounded-full bg-[#fef08a] shadow-[0_0_12px_#fef08a] -top-1.5 left-1/2 -translate-x-1/2 absolute" />
          </div>

          {/* Central Circular Hub displaying the 4 Time Units */}
          <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-[#3d0615] via-[#26020b] to-[#140105] border-2 border-[#d4af37] shadow-[0_0_50px_rgba(212,175,55,0.4)] flex flex-col items-center justify-center p-4 z-10">
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-center">
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#fef08a] drop-shadow">
                  {String(timeLeft.days).padStart(2, '0')}
                </span>
                <span className="block text-[8px] sm:text-[9px] font-mono uppercase tracking-widest text-[#d4af37]">
                  Days
                </span>
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#fef08a] drop-shadow">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="block text-[8px] sm:text-[9px] font-mono uppercase tracking-widest text-[#d4af37]">
                  Hours
                </span>
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#fef08a] drop-shadow">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="block text-[8px] sm:text-[9px] font-mono uppercase tracking-widest text-[#d4af37]">
                  Mins
                </span>
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#f5d77f] drop-shadow animate-pulse">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className="block text-[8px] sm:text-[9px] font-mono uppercase tracking-widest text-[#d4af37]">
                  Secs
                </span>
              </div>
            </div>

            <div className="mt-2 pt-2 border-t border-[#d4af37]/30 flex items-center gap-1 text-[8px] font-mono uppercase tracking-widest text-[#fde68a]">
              <Disc className="w-3 h-3 text-[#d4af37] animate-spin-slow" />
              <span>Real-Time Clockwork</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CircularAstrolabeTimer;
