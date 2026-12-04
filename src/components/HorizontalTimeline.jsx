import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIMELINE_STORIES, GALLERY_PHOTOS, CIRCULAR_REEL_MEMORIES } from '../data/photos';

gsap.registerPlugin(ScrollTrigger);

// Horizontal Scroll Lock with Main String + Two Diagonal Background Photo Strings
const HorizontalTimeline = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const bgTopRef = useRef(null);
  const bgBottomRef = useRef(null);
  const progressBarRef = useRef(null);

  // Main center photos (full focus, prominent)
  const mainPhotos = [
    TIMELINE_STORIES[0].image,
    GALLERY_PHOTOS[0].image,
    TIMELINE_STORIES[1].image,
    GALLERY_PHOTOS[1].image,
    TIMELINE_STORIES[2].image,
    GALLERY_PHOTOS[4].image,
    TIMELINE_STORIES[3].image,
    GALLERY_PHOTOS[6].image,
    TIMELINE_STORIES[4].image,
  ];

  // Top diagonal background string photos
  const bgPhotosTop = [
    GALLERY_PHOTOS[2].image,
    CIRCULAR_REEL_MEMORIES[1].image,
    GALLERY_PHOTOS[3].image,
    CIRCULAR_REEL_MEMORIES[3].image,
    GALLERY_PHOTOS[5].image,
    CIRCULAR_REEL_MEMORIES[5].image,
    GALLERY_PHOTOS[7].image,
    CIRCULAR_REEL_MEMORIES[7].image,
    GALLERY_PHOTOS[0].image,
    CIRCULAR_REEL_MEMORIES[2].image,
    GALLERY_PHOTOS[4].image,
  ];

  // Bottom diagonal background string photos
  const bgPhotosBottom = [
    CIRCULAR_REEL_MEMORIES[0].image,
    GALLERY_PHOTOS[4].image,
    CIRCULAR_REEL_MEMORIES[2].image,
    GALLERY_PHOTOS[6].image,
    CIRCULAR_REEL_MEMORIES[4].image,
    GALLERY_PHOTOS[1].image,
    CIRCULAR_REEL_MEMORIES[6].image,
    GALLERY_PHOTOS[3].image,
    CIRCULAR_REEL_MEMORIES[7].image,
    GALLERY_PHOTOS[5].image,
    CIRCULAR_REEL_MEMORIES[1].image,
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    const bgTop = bgTopRef.current;
    const bgBottom = bgBottomRef.current;
    const progressBar = progressBarRef.current;

    if (!section || !container) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${container.scrollWidth - window.innerWidth + 600}`,
          pin: true,
          scrub: 1.2,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressBar) {
              progressBar.style.width = `${self.progress * 100}%`;
            }
          },
        },
      });

      // Main center horizontal scroll
      tl.to(
        container,
        {
          x: () => -(container.scrollWidth - window.innerWidth + 80),
          ease: 'none',
        },
        0
      );

      // Top diagonal background string scroll
      if (bgTop) {
        tl.to(
          bgTop,
          {
            x: () => -(bgTop.scrollWidth - window.innerWidth + 140),
            ease: 'none',
          },
          0
        );
      }

      // Bottom diagonal background string scroll
      if (bgBottom) {
        tl.to(
          bgBottom,
          {
            x: () => -(bgBottom.scrollWidth - window.innerWidth + 140),
            ease: 'none',
          },
          0
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="horizontal-photos"
      ref={sectionRef}
      className="relative min-h-screen bg-transparent overflow-hidden flex flex-col justify-center py-12 select-none"
    >
      {/* Top Subtle Progress Indicator */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-amber-100/60 z-30">
        <div
          ref={progressBarRef}
          className="h-full bg-amber-500 transition-all duration-75"
          style={{ width: '0%' }}
        />
      </div>

      {/* 1. TOP DIAGONAL BACKGROUND STRING */}
      <div className="absolute top-6 sm:top-10 left-[-5%] right-[-5%] z-0 pointer-events-none transform -rotate-[5deg] sm:-rotate-[4.5deg] origin-left">
        <div
          ref={bgTopRef}
          className="flex items-center gap-5 sm:gap-8 pl-8 pr-16 will-change-transform"
        >
          {bgPhotosTop.map((imgSrc, idx) => (
            <div
              key={idx}
              className="w-[180px] sm:w-[260px] md:w-[300px] h-[120px] sm:h-[180px] shrink-0 rounded-xl overflow-hidden bg-amber-50 opacity-40 shadow-md"
            >
              <img
                src={imgSrc}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover object-[center_20%] select-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 2. MAIN CENTER HORIZONTAL STRING (Prominent, sharp, full-focus) */}
      <div className="relative z-10 my-auto py-4">
        <div
          ref={containerRef}
          className="flex items-center gap-6 sm:gap-10 pl-6 sm:pl-16 pr-16 will-change-transform"
        >
          {mainPhotos.map((imgSrc, idx) => (
            <div
              key={idx}
              className="w-[280px] sm:w-[440px] md:w-[500px] h-[340px] sm:h-[460px] shrink-0 rounded-2xl overflow-hidden pure-photo bg-amber-50"
            >
              <img
                src={imgSrc}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover object-[center_20%] select-none transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 3. BOTTOM DIAGONAL BACKGROUND STRING */}
      <div className="absolute bottom-6 sm:bottom-10 left-[-5%] right-[-5%] z-0 pointer-events-none transform rotate-[5deg] sm:rotate-[4.5deg] origin-left">
        <div
          ref={bgBottomRef}
          className="flex items-center gap-5 sm:gap-8 pl-8 pr-16 will-change-transform"
        >
          {bgPhotosBottom.map((imgSrc, idx) => (
            <div
              key={idx}
              className="w-[180px] sm:w-[260px] md:w-[300px] h-[120px] sm:h-[180px] shrink-0 rounded-xl overflow-hidden bg-amber-50 opacity-40 shadow-md"
            >
              <img
                src={imgSrc}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover object-[center_20%] select-none"
              />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default HorizontalTimeline;
