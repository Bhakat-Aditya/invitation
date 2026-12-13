import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, MapPin, Sparkles, ExternalLink } from 'lucide-react';
import { COUPLE_HERO_IMAGE } from '../data/photos';

gsap.registerPlugin(ScrollTrigger);

const CircularHeroUniverse = () => {
  const pinContainerRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);
  const centerPortraitRef = useRef(null);
  const textContentRef = useRef(null);

  const googleMapsUrl = 'https://maps.app.goo.gl/hXdk5tMuxCzrPkFQ8';

  useEffect(() => {
    const container = pinContainerRef.current;
    const r1 = ring1Ref.current;
    const r2 = ring2Ref.current;
    const r3 = ring3Ref.current;
    const center = centerPortraitRef.current;
    const text = textContentRef.current;

    if (!container || !r1 || !r2 || !r3 || !center) return;

    const ctx = gsap.context(() => {
      // Scroll-Locked Circular Pin Animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=1400',
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
        },
      });

      // Outer ring rotates clockwise by 280deg
      tl.to(r1, { rotation: 280, ease: 'none' }, 0);
      // Middle ring counter-rotates by -240deg
      tl.to(r2, { rotation: -240, ease: 'none' }, 0);
      // Inner ring rotates by 180deg
      tl.to(r3, { rotation: 180, ease: 'none' }, 0);

      // Central circular medallion zooms in 3D
      tl.to(center, { scale: 1.15, boxShadow: '0 0 60px rgba(212,175,55,0.7)', ease: 'none' }, 0);

      // Subtle parallax on texts
      if (text) {
        tl.to(text, { y: -30, opacity: 0.95, ease: 'none' }, 0);
      }
    }, container);

    return () => ctx.revert();
  }, []);

  const auspiciousSymbols = ['শুভ', 'লাভ', 'ওঁ', 'শ্রী', 'মঙ্গল', 'আনন্দ', 'প্রেম', 'ভক্তি'];

  return (
    <section
      id="hero"
      ref={pinContainerRef}
      className="relative min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 overflow-hidden royal-pattern"
    >
      {/* Opulent Ambient Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-gradient-to-tr from-[#d4af37]/25 via-[#881337]/35 to-[#f5d77f]/20 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
        
        {/* Auspicious Invocation Header */}
        <div className="mb-4 select-none">
          <p className="font-serif text-sm sm:text-base tracking-[0.3em] uppercase text-[#f5d77f] font-semibold drop-shadow">
            || শ্রী গণেশায় নমঃ || • || শুভ বিবাহ বার্ষিকী ||
          </p>
          <div className="flex items-center justify-center gap-3 mt-1.5">
            <span className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
            <span className="text-[#d4af37] text-lg">🪔</span>
            <span className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
          </div>
        </div>

        {/* Top Silver Jubilee Pill */}
        <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full border border-[#d4af37] bg-gradient-to-r from-[#4a0413] via-[#700b21] to-[#4a0413] shadow-[0_0_20px_rgba(212,175,55,0.35)] mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#fcd34d]" />
          <span className="font-mono text-xs tracking-[0.25em] uppercase font-bold text-[#fef08a]">
            The 25th Silver Jubilee
          </span>
          <Sparkles className="w-3.5 h-3.5 text-[#fcd34d]" />
        </div>

        {/* Grand Calligraphy Title */}
        <p className="font-script text-3xl sm:text-4xl md:text-5xl text-[#fef08a] mb-2 tracking-wide">
          With joy &amp; reverence, we invite you to celebrate
        </p>

        <h1 className="font-serif text-3xl sm:text-5xl md:text-7xl font-normal text-white leading-tight mb-4">
          Sanjana &amp; Susmit&apos;s{' '}
          <span className="gold-foil-text italic font-serif block sm:inline">
            25th Anniversary Party
          </span>
        </h1>

        {/* =========================================================================
            SCROLL-LOCKED MULTI-TIER CIRCULAR UNIVERSE
            ========================================================================= */}
        <div className="relative w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] my-6 flex items-center justify-center select-none">
          
          {/* Ring 1 (Outer Ring): Auspicious Symbols Orbiting Clockwise */}
          <div
            ref={ring1Ref}
            className="absolute inset-0 rounded-full border-2 border-dashed border-[#d4af37]/60 flex items-center justify-center will-change-transform"
          >
            {auspiciousSymbols.map((sym, idx) => {
              const angle = (idx * 360) / auspiciousSymbols.length;
              const rad = (angle * Math.PI) / 180;
              const dist = typeof window !== 'undefined' && window.innerWidth < 640 ? 160 : 215;
              const x = Math.cos(rad) * dist;
              const y = Math.sin(rad) * dist;

              return (
                <div
                  key={idx}
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                  className="absolute w-8 h-8 rounded-full bg-[#3d0615] border border-[#d4af37] flex items-center justify-center text-xs font-serif font-bold text-[#fef08a] shadow-[0_0_12px_rgba(212,175,55,0.4)]"
                >
                  {sym}
                </div>
              );
            })}
          </div>

          {/* Ring 2 (Middle Ring): Ornate Filigree Track Counter-Rotating */}
          <div
            ref={ring2Ref}
            className="absolute inset-6 rounded-full border-2 border-dotted border-[#f5d77f]/50 flex items-center justify-center will-change-transform"
          >
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <div
                key={deg}
                style={{ transform: `rotate(${deg}deg) translateY(-170px)` }}
                className="absolute text-sm text-[#d4af37]"
              >
                ✦
              </div>
            ))}
          </div>

          {/* Ring 3 (Inner Ring): Golden Petal Aura */}
          <div
            ref={ring3Ref}
            className="absolute inset-14 rounded-full border border-[#d4af37]/70 will-change-transform shadow-[inset_0_0_20px_rgba(212,175,55,0.2)]"
          />

          {/* Central Portrait Medallion */}
          <div
            ref={centerPortraitRef}
            className="relative w-44 h-44 sm:w-60 sm:h-60 rounded-full p-2 bg-gradient-to-br from-[#d4af37] via-[#f5d77f] to-[#881337] shadow-[0_15px_45px_rgba(0,0,0,0.8)] z-10 transition-transform"
          >
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#26020b] relative group">
              <img
                src={COUPLE_HERO_IMAGE}
                alt="Sanjana & Susmit 25th Silver Jubilee"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              
              <div className="absolute bottom-2 inset-x-0 text-center">
                <span className="font-serif text-sm font-bold text-white drop-shadow">Sanjana &amp; Susmit</span>
                <span className="block text-[9px] font-mono uppercase tracking-widest text-[#fef08a]">25 Years of Bliss</span>
              </div>
            </div>

            {/* Orbiting Golden Wax Seal */}
            <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-gradient-to-br from-[#fef08a] to-[#d4af37] border-2 border-white flex flex-col items-center justify-center shadow-lg text-[#26020b]">
              <span className="font-serif text-xs font-bold leading-none">25th</span>
              <span className="text-[7px] font-mono uppercase tracking-tighter leading-none mt-0.5 font-bold">Silver</span>
            </div>
          </div>
        </div>

        {/* Text Content & Invitation Details (Underneath the circular universe) */}
        <div ref={textContentRef} className="max-w-2xl mx-auto space-y-4">
          <p className="font-serif text-amber-100/90 text-sm sm:text-base font-light leading-relaxed">
            Welcoming our beloved relatives from <strong className="text-[#fef08a] font-semibold">Kolkata</strong>, Midnapore, and across the world to an unforgettable celebration party!
          </p>

          {/* Key Invitation Details Strip */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3d0615]/80 border border-[#d4af37]/40 shadow-sm text-xs font-mono text-[#fef08a]">
              <Calendar className="w-4 h-4 text-[#d4af37]" />
              <span>27th December</span>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3d0615]/80 border border-[#d4af37]/40 shadow-sm text-xs font-mono text-[#fef08a]">
              <Clock className="w-4 h-4 text-[#d4af37]" />
              <span>From 7:00 PM Onwards</span>
            </div>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3d0615]/80 border border-[#d4af37] shadow-sm text-xs font-mono text-[#fef08a] hover:bg-[#52091d] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#d4af37]" />
              <span>Bhakat Lodge, Khaprail Bazar, Midnapore</span>
              <ExternalLink className="w-3 h-3 text-[#d4af37]" />
            </a>
          </div>

          <p className="text-[11px] font-mono text-[#d4af37] tracking-widest uppercase pt-2 animate-pulse">
            Scroll down to rotate through the circular celebration ↓
          </p>
        </div>

      </div>
    </section>
  );
};

export default CircularHeroUniverse;
