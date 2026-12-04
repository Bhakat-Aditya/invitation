import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import { CIRCULAR_REEL_MEMORIES } from '../data/photos';

gsap.registerPlugin(ScrollTrigger);

// 3D Circular Ring of Memories with Dynamic Ambient Backdrop (Mirrors the active front photo)
const CircularMovieReel = () => {
  const sectionRef = useRef(null);
  const ringRef = useRef(null);
  const [rotation, setRotation] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const memories = CIRCULAR_REEL_MEMORIES;
  const total = memories.length;
  const angleStep = 360 / total;

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Carefully tuned 3D radius for optimal spacing and perspective
  const radius = isMobile ? 210 : 360;
  const perspective = isMobile ? '900px' : '1400px';

  useEffect(() => {
    const section = sectionRef.current;
    const ring = ringRef.current;
    if (!section || !ring) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=1800',
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,
        onUpdate: (self) => {
          const deg = self.progress * 360;
          setRotation(deg);
          gsap.set(ring, {
            rotationY: deg,
            ease: 'none',
          });
        },
      });
    }, section);

    return () => ctx.revert();
  }, [total]);

  // Click on dots to rotate directly to that photo
  const rotateTo = (index) => {
    const targetDeg = index * angleStep;
    gsap.to(ringRef.current, {
      rotationY: targetDeg,
      duration: 0.8,
      ease: 'power2.out',
      onUpdate: () => {
        setRotation(targetDeg);
      },
    });
  };

  // Active photo calculation
  const normalizedRotation = ((rotation % 360) + 360) % 360;
  const activeIndex = Math.round(normalizedRotation / angleStep) % total;
  const activePhoto = memories[activeIndex]?.image || memories[0].image;

  return (
    <section
      id="circular-reel"
      ref={sectionRef}
      className="relative min-h-screen bg-transparent flex flex-col items-center justify-between py-12 sm:py-16 overflow-hidden select-none"
    >
      {/* ========================================================
          DYNAMIC AMBIENT BACKDROP (Like a video canvas mirroring the front)
          ======================================================== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 select-none">
        {/* Softly blurred atmospheric ambient projection of the current photo */}
        <div
          key={activeIndex}
          className="w-full h-full absolute inset-0 transition-opacity duration-1000 ease-out"
        >
          <img
            src={activePhoto}
            alt=""
            className="w-full h-full object-cover blur-[90px] scale-125 opacity-30 transform-gpu animate-[pulse_6s_ease-in-out_infinite]"
          />
        </div>
        {/* Warm golden vignette masks to blend softly into the page */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#fffcf7] via-transparent to-[#fffcf7]" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#fffcf7]/50 to-[#fffcf7]" />
      </div>

      <div className="w-full max-w-5xl mx-auto px-4 flex flex-col items-center justify-between h-full min-h-[640px] relative z-10">
        
        {/* TOP: Header */}
        <div className="relative z-30 flex flex-col items-center text-center shrink-0 mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-white/90 shadow-sm text-amber-950 text-xs font-mono uppercase tracking-[0.25em] mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>360° Circular Ring of Memories</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl text-[#291a10] font-normal tracking-wide">
            Sanjana &amp; Susmit Through the <span className="royal-gold-text font-bold">Years</span>
          </h2>
        </div>

        {/* CENTER: Clean, Pristine 3D Perspective Stage */}
        <div
          className="relative w-full h-[380px] sm:h-[460px] flex items-center justify-center shrink-0 my-2"
          style={{ perspective }}
        >
          {/* Single Clean 3D Rotating Ring */}
          <div
            ref={ringRef}
            className="relative w-[190px] sm:w-[260px] h-[270px] sm:h-[360px] will-change-transform z-20"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateY(${rotation}deg)`,
            }}
          >
            {memories.map((mem, idx) => {
              const cardAngle = idx * angleStep;

              // Calculate angle relative to front for smooth depth reflection
              const relAngle = ((cardAngle - normalizedRotation + 180) % 360) - 180;
              const isFront = Math.abs(relAngle) < angleStep / 1.5;

              return (
                <div
                  key={mem.id}
                  onClick={() => rotateTo(idx)}
                  className={`absolute inset-0 cursor-pointer rounded-2xl overflow-hidden pure-photo bg-amber-50 transition-all duration-500 ${
                    isFront
                      ? 'shadow-[0_25px_50px_rgba(41,26,16,0.22)] scale-105 z-30 opacity-100'
                      : 'opacity-70 hover:opacity-95'
                  }`}
                  style={{
                    transform: `rotateY(${cardAngle}deg) translateZ(${radius}px)`,
                    backfaceVisibility: 'hidden',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <img
                    src={mem.image}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover object-[center_20%] select-none pointer-events-none"
                  />
                  {/* Subtle glass reflection on the front active card */}
                  {isFront && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Central Floor Ambient Shadow */}
          <div className="absolute bottom-2 w-52 sm:w-72 h-8 bg-amber-900/10 rounded-full blur-xl pointer-events-none" />
        </div>

        {/* BOTTOM: Controls & Notice */}
        <div className="relative z-30 flex flex-col items-center text-center shrink-0 mt-4 sm:mt-6">
          {/* Interactive Indicator Dots */}
          <div className="flex items-center gap-2 mb-2.5">
            {memories.map((_, idx) => (
              <button
                key={idx}
                onClick={() => rotateTo(idx)}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  idx === activeIndex
                    ? 'w-7 h-2 bg-amber-600 shadow-sm'
                    : 'w-2 h-2 bg-stone-300 hover:bg-amber-400'
                }`}
                aria-label={`Go to photo ${idx + 1}`}
              />
            ))}
          </div>

          <p className="text-xs font-mono text-stone-500">
            Scroll down to rotate through the memories ↺
          </p>
        </div>

      </div>
    </section>
  );
};

export default CircularMovieReel;
