import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Film, Disc, Sparkles } from 'lucide-react';
import { CIRCULAR_REEL_MEMORIES } from '../data/photos';

gsap.registerPlugin(ScrollTrigger);

const Circular3DMovieReel = () => {
  const pinSectionRef = useRef(null);
  const circularReelRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const totalMemories = CIRCULAR_REEL_MEMORIES.length;

  useEffect(() => {
    const section = pinSectionRef.current;
    const reel = circularReelRef.current;
    if (!section || !reel) return;

    const ctx = gsap.context(() => {
      // Powerful Scroll-Lock for 2000px distance
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=2000',
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,
        onUpdate: (self) => {
          // Continuous 360 rotation driven by scroll progress
          const rotation = self.progress * 360;
          gsap.set(reel, { rotation });

          // Determine which memory is currently at the top focal point
          const stepAngle = 360 / totalMemories;
          const normalized = (rotation % 360 + 360) % 360;
          const index = Math.round(normalized / stepAngle) % totalMemories;
          setActiveIndex(index);
        },
      });
    }, section);

    return () => ctx.revert();
  }, [totalMemories]);

  const activeMemory = CIRCULAR_REEL_MEMORIES[activeIndex] || CIRCULAR_REEL_MEMORIES[0];
  const radius = 230; // Radius in pixels for desktop circular orbit

  return (
    <section
      id="reel"
      ref={pinSectionRef}
      className="relative min-h-screen bg-[#24020a] text-white flex items-center justify-center overflow-hidden py-10 royal-pattern"
    >
      {/* Cinematic Projector Light Cone & Radial Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.25)_0%,rgba(36,2,10,0.9)_70%)] pointer-events-none" />

      {/* Pinned Title Header */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 text-center w-full px-4">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#3d0615] border border-[#d4af37] text-[#fef08a] text-xs font-mono uppercase tracking-[0.25em] mb-2 shadow-lg">
          <Film className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>Scroll-Locked 360° Circular Movie Reel</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-4xl text-white font-normal">
          The <span className="gold-foil-text italic font-serif">Silver Screen of Sanjana &amp; Susmit&apos;s Life</span>
        </h2>
        <p className="text-amber-100/80 text-xs sm:text-sm font-serif font-light mt-1 hidden sm:block">
          Scroll down to lock the screen and spin the circular film reel through 25 years of memories.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-24 sm:pt-20 relative z-10">
        
        {/* =========================================================================
            LEFT: THE GIANT 360° CIRCULAR ROTATING MOVIE CAROUSEL (7 cols)
            ========================================================================= */}
        <div className="lg:col-span-7 flex items-center justify-center relative select-none">
          <div className="relative w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] flex items-center justify-center">
            
            {/* Outer Sprocket Track with 35mm film holes */}
            <div className="absolute inset-0 rounded-full border-4 border-dashed border-[#d4af37]/50 animate-[spin_55s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border-2 border-[#d4af37]/30" />

            {/* Rotating Circular Film Turntable */}
            <div
              ref={circularReelRef}
              className="relative w-full h-full flex items-center justify-center will-change-transform"
            >
              {CIRCULAR_REEL_MEMORIES.map((mem, idx) => {
                const angle = (idx * 360) / totalMemories;
                const rad = (angle * Math.PI) / 180;
                const dist = typeof window !== 'undefined' && window.innerWidth < 640 ? 130 : radius;
                const x = Math.cos(rad) * dist;
                const y = Math.sin(rad) * dist;

                const isCurrent = idx === activeIndex;

                return (
                  <div
                    key={mem.id}
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                    className="absolute cursor-pointer transition-transform duration-300"
                    onClick={() => setActiveIndex(idx)}
                  >
                    <div
                      className={`relative rounded-full overflow-hidden transition-all duration-400 ${
                        isCurrent
                          ? 'w-20 h-20 sm:w-28 sm:h-28 ring-4 ring-[#fef08a] shadow-[0_0_35px_rgba(212,175,55,0.9)] scale-115 z-20'
                          : 'w-12 h-12 sm:w-16 sm:h-16 ring-2 ring-[#d4af37]/50 opacity-65 hover:opacity-100 hover:scale-105'
                      }`}
                    >
                      <img
                        src={mem.image}
                        alt={`Memory ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Central 24K Gold Projector Core */}
            <div className="absolute w-24 h-24 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-[#fef08a] via-[#d4af37] to-[#881337] p-1.5 shadow-[0_0_50px_rgba(212,175,55,0.6)] flex items-center justify-center pointer-events-none z-10">
              <div className="w-full h-full rounded-full bg-[#26020b] border-2 border-[#d4af37] flex flex-col items-center justify-center text-center p-2">
                <Disc className="w-6 h-6 text-[#d4af37] animate-spin-slow mb-0.5" />
                <span className="font-serif text-xl sm:text-3xl font-bold text-white leading-none">25th</span>
                <span className="text-[7px] sm:text-[10px] font-mono uppercase tracking-[0.25em] text-[#fef08a] font-bold mt-1">
                  Film Reel
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            RIGHT: ACTIVE CINEMATIC STORY CARD (5 cols)
            ========================================================================= */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="royal-wine-card p-6 sm:p-8 rounded-3xl shadow-2xl relative overflow-hidden border-2 border-[#d4af37]">
            {/* Active Film Snapshot */}
            <div className="relative rounded-2xl overflow-hidden aspect-video mb-4 border border-[#d4af37] bg-black shadow-lg">
              <img
                src={activeMemory.image}
                alt={`Memory ${activeMemory.id}`}
                className="w-full h-full object-cover transition-transform duration-700"
              />
            </div>

            {/* Circular Orbit Selector Dots */}
            <div className="flex items-center justify-between pt-3 border-t border-[#d4af37]/30">
              <span className="text-[10px] font-mono text-[#d4af37] uppercase tracking-wider font-semibold">
                Scroll to rotate reel:
              </span>
              <div className="flex items-center gap-1.5">
                {CIRCULAR_REEL_MEMORIES.map((m, idx) => (
                  <button
                    key={m.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'w-6 bg-[#fef08a]'
                        : 'w-2.5 bg-[#4a0413] hover:bg-[#d4af37]'
                    }`}
                    aria-label={`Select scene ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Circular3DMovieReel;
