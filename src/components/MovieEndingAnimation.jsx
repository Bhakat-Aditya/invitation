import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Heart, Film, Clapperboard, Sparkles } from 'lucide-react';
import { GALLERY_PHOTOS, CIRCULAR_REEL_MEMORIES, TIMELINE_STORIES } from '../data/photos';

gsap.registerPlugin(ScrollTrigger);

// Cinematic Movie Ending Animation (Authentic 35mm Dual Celluloid Film Strips & Premiere Card)
const MovieEndingAnimation = () => {
  const containerRef = useRef(null);
  const strip1Ref = useRef(null);
  const strip2Ref = useRef(null);

  const googleMapsUrl = 'https://maps.app.goo.gl/hXdk5tMuxCzrPkFQ8';

  // Curated photo sets for the dual film strips
  const topFilmPhotos = [
    ...GALLERY_PHOTOS,
    ...GALLERY_PHOTOS,
  ];

  const bottomFilmPhotos = [
    ...CIRCULAR_REEL_MEMORIES,
    ...TIMELINE_STORIES,
  ];

  useEffect(() => {
    const container = containerRef.current;
    const strip1 = strip1Ref.current;
    const strip2 = strip2Ref.current;

    if (!container || !strip1 || !strip2) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      // Top film strip glides left
      tl.to(
        strip1,
        {
          x: '-35%',
          ease: 'none',
        },
        0
      );

      // Bottom film strip glides right (opposing direction for cinematic depth)
      tl.fromTo(
        strip2,
        { x: '-30%' },
        {
          x: '0%',
          ease: 'none',
        },
        0
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="movie-ending"
      ref={containerRef}
      className="py-24 bg-transparent relative overflow-hidden text-center select-none"
    >
      {/* Cinematic Golden Projector Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-b from-amber-200/30 via-orange-100/20 to-transparent blur-[140px] pointer-events-none rounded-full" />

      <div className="w-full max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Cinema Header */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/90 shadow-sm text-amber-950 text-xs font-mono uppercase tracking-[0.25em] mb-3">
          <Clapperboard className="w-4 h-4 text-amber-600" />
          <span>The Silver Screen Finale • 2001 – 2026</span>
        </div>

        <h2 className="font-serif text-4xl sm:text-6xl text-[#291a10] font-normal mb-3">
          A 25-Year Love Story <span className="royal-gold-text font-bold">in Motion</span>
        </h2>

        <p className="font-script text-3xl sm:text-5xl text-amber-800 mb-12 tracking-wide">
          25 Years Down... A Lifetime to Celebrate
        </p>

        {/* ========================================================
            AUTHENTIC 35mm CELLULOID DUAL FILM STRIPS (Pure Photography)
            ======================================================== */}
        <div className="space-y-6 my-10 overflow-hidden">
          
          {/* STRIP 1: 35mm Celluloid Gliding Left */}
          <div className="relative py-3.5 bg-[#181512] shadow-2xl rounded-2xl overflow-hidden border-y border-amber-500/30">
            {/* Top Film Sprocket Holes & Metadata */}
            <div className="flex items-center justify-between px-4 mb-2.5 text-[9px] font-mono text-amber-400/60 uppercase tracking-widest">
              <span>● KODAK GOLD 35mm</span>
              <div className="flex gap-4">
                {[...Array(24)].map((_, i) => (
                  <span key={i} className="w-3.5 h-2 rounded-[2px] bg-amber-400/20 border border-amber-400/30 inline-block" />
                ))}
              </div>
              <span>SCENE 2001–2026 ●</span>
            </div>

            {/* Photos Strip 1 (Pure images only, borderless) */}
            <div ref={strip1Ref} className="flex gap-4 sm:gap-6 items-center w-max will-change-transform pl-4">
              {topFilmPhotos.map((p, idx) => (
                <div
                  key={idx}
                  className="w-52 sm:w-72 h-36 sm:h-48 rounded-xl overflow-hidden bg-stone-900 shrink-0 shadow-lg"
                >
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover object-[center_20%] transition-transform duration-700 hover:scale-105"
                  />
                </div>
              ))}
            </div>

            {/* Bottom Film Sprocket Holes & Metadata */}
            <div className="flex items-center justify-between px-4 mt-2.5 text-[9px] font-mono text-amber-400/60 uppercase tracking-widest">
              <span>● 27 DEC 2026</span>
              <div className="flex gap-4">
                {[...Array(24)].map((_, i) => (
                  <span key={i} className="w-3.5 h-2 rounded-[2px] bg-amber-400/20 border border-amber-400/30 inline-block" />
                ))}
              </div>
              <span>25 YEARS OF LOVE ●</span>
            </div>
          </div>

          {/* STRIP 2: 35mm Celluloid Gliding Right (Opposing parallax motion) */}
          <div className="relative py-3.5 bg-[#181512] shadow-2xl rounded-2xl overflow-hidden border-y border-amber-500/30">
            {/* Top Film Sprocket Holes & Metadata */}
            <div className="flex items-center justify-between px-4 mb-2.5 text-[9px] font-mono text-amber-400/60 uppercase tracking-widest">
              <span>● SILVER JUBILEE REEL</span>
              <div className="flex gap-4">
                {[...Array(24)].map((_, i) => (
                  <span key={i} className="w-3.5 h-2 rounded-[2px] bg-amber-400/20 border border-amber-400/30 inline-block" />
                ))}
              </div>
              <span>TAKE 25 ●</span>
            </div>

            {/* Photos Strip 2 (Pure images only, borderless) */}
            <div ref={strip2Ref} className="flex gap-4 sm:gap-6 items-center w-max will-change-transform pl-4">
              {bottomFilmPhotos.map((p, idx) => (
                <div
                  key={idx}
                  className="w-52 sm:w-72 h-36 sm:h-48 rounded-xl overflow-hidden bg-stone-900 shrink-0 shadow-lg"
                >
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover object-[center_20%] transition-transform duration-700 hover:scale-105"
                  />
                </div>
              ))}
            </div>

            {/* Bottom Film Sprocket Holes & Metadata */}
            <div className="flex items-center justify-between px-4 mt-2.5 text-[9px] font-mono text-amber-400/60 uppercase tracking-widest">
              <span>● 5:00 PM ONWARDS</span>
              <div className="flex gap-4">
                {[...Array(24)].map((_, i) => (
                  <span key={i} className="w-3.5 h-2 rounded-[2px] bg-amber-400/20 border border-amber-400/30 inline-block" />
                ))}
              </div>
              <span>FOREVER &amp; ALWAYS ●</span>
            </div>
          </div>

        </div>

        {/* ========================================================
            CINEMATIC PREMIERE CLOSING INVITATION CARD
            ======================================================== */}
        <div className="bg-white p-8 sm:p-14 rounded-3xl shadow-[0_20px_50px_rgba(41,26,16,0.08)] max-w-2xl mx-auto mt-16 text-center transition-all hover:shadow-[0_25px_60px_rgba(41,26,16,0.12)]">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mx-auto mb-6 shadow-md shadow-amber-600/20">
            <Heart className="w-8 h-8 text-white fill-white" />
          </div>
          
          <h3 className="font-serif text-3xl sm:text-5xl text-[#291a10] font-normal mb-3">
            The Premiere of <span className="royal-gold-text font-bold">Forever</span>
          </h3>

          <p className="text-stone-700 font-serif text-base sm:text-lg leading-relaxed mb-8 max-w-lg mx-auto">
            Come join us as we roll out the celebration for Sanjana &amp; Susmit on{' '}
            <strong className="text-amber-950 font-bold">27th December from 5:00 PM</strong> at{' '}
            <strong className="text-amber-950 font-bold">Bhakat Lodge, Khaprail Bazar, Midnapore</strong>.
          </p>

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-9 py-4 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-serif text-sm font-bold uppercase tracking-wider shadow-lg shadow-amber-600/20 transition-all hover:scale-105"
          >
            <MapPin className="w-4 h-4 text-amber-100" />
            <span>Open Location on Google Maps</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default MovieEndingAnimation;
