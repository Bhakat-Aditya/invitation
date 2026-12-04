import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import { TIMELINE_STORIES } from '../data/photos';

gsap.registerPlugin(ScrollTrigger);

const CircularMilestoneOrbit = () => {
  const pinSectionRef = useRef(null);
  const orbitDialRef = useRef(null);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  const totalStories = TIMELINE_STORIES.length;

  useEffect(() => {
    const section = pinSectionRef.current;
    const dial = orbitDialRef.current;
    if (!section || !dial) return;

    const ctx = gsap.context(() => {
      // Scroll-Locked Circular Milestone Dial
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=1600',
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        onUpdate: (self) => {
          // Arc rotation from 0 to 180 degrees
          const angle = self.progress * 180;
          gsap.set(dial, { rotation: angle });

          const step = 1 / totalStories;
          const current = Math.min(
            totalStories - 1,
            Math.floor(self.progress / step)
          );
          setActiveStoryIndex(current);
        },
      });
    }, section);

    return () => ctx.revert();
  }, [totalStories]);

  const activeStory = TIMELINE_STORIES[activeStoryIndex] || TIMELINE_STORIES[0];

  return (
    <section
      id="milestones"
      ref={pinSectionRef}
      className="relative min-h-screen bg-[#1c0207] text-white flex items-center justify-center overflow-hidden py-10 royal-pattern border-t border-[#d4af37]/30"
    >
      {/* Background Radial Light Beam */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] bg-[#d4af37]/15 rounded-full blur-[160px] pointer-events-none" />

      {/* Pinned Title Header */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 text-center w-full px-4">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#3d0615] border border-[#d4af37] text-[#fef08a] text-xs font-mono uppercase tracking-[0.25em] mb-2 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>Scroll-Locked Circular Journey • 2001–2026</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-4xl text-white font-normal">
          The 25-Year <span className="gold-foil-text italic font-serif">Celestial Orbit</span>
        </h2>
        <p className="text-amber-100/80 text-xs sm:text-sm font-serif font-light mt-1 hidden sm:block">
          Scroll down to lock the screen and guide the golden diya along the 25-year arc of devotion.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-24 sm:pt-20 relative z-10">
        
        {/* =========================================================================
            LEFT: ROTATING CIRCULAR MILESTONE ORBIT
            ========================================================================= */}
        <div className="lg:col-span-6 flex items-center justify-center relative select-none">
          <div className="relative w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] flex items-center justify-center">
            
            {/* Outer Circular Astrological Track */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#d4af37]/50" />
            <div className="absolute inset-8 rounded-full border border-[#d4af37]/25" />

            {/* Rotating Arm with Glowing Diya Needle */}
            <div
              ref={orbitDialRef}
              className="absolute inset-0 flex items-start justify-center will-change-transform"
            >
              <div className="w-10 h-10 -mt-5 rounded-full bg-gradient-to-br from-[#fef08a] to-[#d4af37] border-2 border-white shadow-[0_0_25px_#fef08a] flex items-center justify-center text-lg animate-pulse">
                🪔
              </div>
            </div>

            {/* 5 Milestone Circular Nodes along the Circle */}
            {TIMELINE_STORIES.map((s, idx) => {
              const angle = (idx * 180) / (totalStories - 1) - 90; // Arc from -90 to 90 deg
              const rad = (angle * Math.PI) / 180;
              const dist = typeof window !== 'undefined' && window.innerWidth < 640 ? 130 : 200;
              const x = Math.cos(rad) * dist;
              const y = Math.sin(rad) * dist;

              const isCurrent = idx === activeStoryIndex;

              return (
                <div
                  key={s.id}
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                  onClick={() => setActiveStoryIndex(idx)}
                  className={`absolute cursor-pointer transition-all duration-300 rounded-full flex flex-col items-center justify-center ${
                    isCurrent
                      ? 'w-16 h-16 sm:w-20 sm:h-20 bg-[#fef08a] text-[#26020b] ring-4 ring-[#d4af37] shadow-[0_0_30px_#fef08a] scale-110 z-20'
                      : 'w-11 h-11 sm:w-14 sm:h-14 bg-[#3d0615] text-[#fef08a] border-2 border-[#d4af37]/60 hover:scale-105'
                  }`}
                >
                  <span className="font-serif font-bold text-xs sm:text-sm">{idx + 1}</span>
                </div>
              );
            })}

            {/* Central Emblem */}
            <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-[#d4af37] to-[#700b21] p-1 shadow-2xl flex items-center justify-center pointer-events-none z-10">
              <div className="w-full h-full rounded-full bg-[#26020b] border-2 border-[#d4af37] flex flex-col items-center justify-center text-center p-2">
                <span className="font-serif text-2xl sm:text-3xl font-bold text-white leading-none">25</span>
                <span className="text-[8px] sm:text-[10px] font-mono uppercase tracking-[0.2em] text-[#fef08a] font-bold mt-1">
                  Years of Love
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* =========================================================================
            RIGHT: ACTIVE MILESTONE STORY DISPLAY
            ========================================================================= */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="royal-wine-card p-6 sm:p-9 rounded-3xl border-2 border-[#d4af37] shadow-2xl relative overflow-hidden">
            
            {/* Pure Photo Display */}
            <div className="relative rounded-2xl overflow-hidden aspect-video mb-4 border border-[#d4af37] bg-black shadow-lg">
              <img
                src={activeStory.image}
                alt={`Memory ${activeStoryIndex + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Orbit Indicator */}
            <div className="flex items-center justify-between pt-3 border-t border-[#d4af37]/30 text-xs font-mono text-[#d4af37]">
              <span>Photo {activeStoryIndex + 1} of {totalStories}</span>
              <span>Scroll to orbit through photos →</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default CircularMilestoneOrbit;
