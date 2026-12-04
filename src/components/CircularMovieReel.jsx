import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import { CIRCULAR_REEL_MEMORIES } from '../data/photos';

gsap.registerPlugin(ScrollTrigger);

// Smooth 3D Circular Orbit Carousel of Memories
const CircularMovieReel = () => {
  const sectionRef = useRef(null);
  const tweenRef = useRef(null);
  const rotationRef = useRef(0);
  const [rotation, setRotation] = useState(0);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640
  );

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

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=1800',
        pin: true,
        scrub: 1.1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          if (tweenRef.current) {
            tweenRef.current.kill();
            tweenRef.current = null;
          }
          const deg = self.progress * 360;
          rotationRef.current = deg;
          setRotation(deg);
        },
      });
    }, section);

    return () => ctx.revert();
  }, [total]);

  // Smoothly rotate along shortest circular arc when clicking a card or dot
  const rotateTo = (index) => {
    const current = rotationRef.current;
    const targetMod = index * angleStep;
    const currentMod = ((current % 360) + 360) % 360;
    let delta = targetMod - currentMod;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;

    const state = { deg: current };
    if (tweenRef.current) tweenRef.current.kill();

    tweenRef.current = gsap.to(state, {
      deg: current + delta,
      duration: 0.65,
      ease: 'power2.out',
      onUpdate: () => {
        rotationRef.current = state.deg;
        setRotation(state.deg);
      },
      onComplete: () => {
        tweenRef.current = null;
      },
    });
  };

  // Active photo calculation (safe modulo)
  const normalizedRotation = ((rotation % 360) + 360) % 360;
  const activeIndex = Math.round(normalizedRotation / angleStep) % total;
  const activePhoto = memories[activeIndex]?.image || memories[0].image;

  // Responsive orbit radii & card dimensions
  const rx = isMobile ? 118 : 310;
  const ry = isMobile ? 14 : 24;

  return (
    <section
      id="circular-reel"
      ref={sectionRef}
      className="relative min-h-[100svh] bg-transparent flex flex-col items-center justify-center py-8 sm:py-14 overflow-hidden select-none"
    >
      {/* Dynamic Soft Ambient Backdrop */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 select-none">
        <div
          key={activeIndex}
          className="w-full h-full absolute inset-0 transition-opacity duration-1000 ease-out"
        >
          <img
            src={activePhoto}
            alt=""
            className="w-full h-full object-cover blur-[100px] scale-125 opacity-20 transform-gpu"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#fffcf7] via-[#fffcf7]/30 to-[#fffcf7]" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#fffcf7]/40 to-[#fffcf7]" />
      </div>

      <div className="w-full max-w-6xl mx-auto px-4 flex flex-col items-center justify-center gap-6 sm:gap-10 relative z-10">
        {/* TOP: Header */}
        <div className="relative z-30 flex flex-col items-center text-center shrink-0">
          <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 rounded-full bg-white/90 border border-amber-200/70 shadow-sm text-amber-950 text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] sm:tracking-[0.25em] mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>360° Circular Ring of Memories</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-5xl text-[#291a10] font-normal tracking-wide leading-tight px-2">
            Sanjana &amp; Susmit Through the <span className="royal-gold-text font-bold">Years</span>
          </h2>
        </div>

        {/* CENTER: Smooth 3D Circular Orbit Carousel */}
        <div
          className="relative w-full h-[290px] sm:h-[400px] flex items-center justify-center shrink-0"
          style={{ perspective: isMobile ? '900px' : '1300px' }}
        >
          {/* Subtle decorative circular orbit halo behind cards */}
          <div
            className="absolute rounded-full border border-amber-300/35 pointer-events-none"
            style={{
              width: isMobile ? '260px' : '640px',
              height: isMobile ? '76px' : '150px',
              transform: 'translateY(110px)',
            }}
          />

          {memories.map((mem, idx) => {
            const cardAngle = idx * angleStep;
            const relAngle = ((((cardAngle - normalizedRotation) % 360) + 540) % 360) - 180;
            const theta = (relAngle * Math.PI) / 180;

            // Smooth continuous circular coordinates (0 = front, ±180 = back)
            const depth = (Math.cos(theta) + 1) / 2; // 1 at front -> 0 at back
            const x = Math.sin(theta) * rx;
            const y = (1 - Math.cos(theta)) * -ry;
            const scale = (isMobile ? 0.54 : 0.56) + (isMobile ? 0.46 : 0.44) * depth;
            const tiltY = -Math.sin(theta) * 18;
            const opacity = 0.14 + 0.86 * Math.pow(depth, 1.3);
            const zIndex = Math.round(depth * 100);
            const isFront = Math.abs(relAngle) < angleStep / 2;

            return (
              <div
                key={mem.id}
                onClick={() => rotateTo(idx)}
                style={{
                  transform: `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotateY(${tiltY}deg)`,
                  opacity,
                  zIndex,
                }}
                className={`absolute w-[195px] sm:w-[250px] h-[255px] sm:h-[330px] cursor-pointer rounded-2xl overflow-hidden bg-amber-50 transition-shadow duration-300 will-change-transform ${
                  isFront
                    ? 'shadow-[0_24px_50px_rgba(41,26,16,0.24)] ring-2 ring-amber-300/70'
                    : 'shadow-[0_12px_28px_rgba(41,26,16,0.12)]'
                }`}
              >
                <img
                  src={mem.image}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover object-[center_20%] select-none pointer-events-none"
                />
              </div>
            );
          })}

          {/* Central Floor Ambient Shadow */}
          <div className="absolute bottom-1 w-44 sm:w-64 h-6 bg-amber-900/12 rounded-full blur-xl pointer-events-none" />
        </div>

        {/* BOTTOM: Controls & Notice */}
        <div className="relative z-30 flex flex-col items-center text-center shrink-0">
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

          <p className="text-[11px] sm:text-xs font-mono text-stone-500">
            Scroll down or tap any photo to rotate ↺
          </p>
        </div>
      </div>
    </section>
  );
};

export default CircularMovieReel;
