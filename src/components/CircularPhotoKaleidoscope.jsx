import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Image, X, ChevronLeft, ChevronRight, ZoomIn, Heart, Sparkles } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/photos';

const CircularPhotoKaleidoscope = () => {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  const handleNextPhoto = (e) => {
    e?.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((prev) => (prev + 1) % GALLERY_PHOTOS.length);
    }
  };

  const handlePrevPhoto = (e) => {
    e?.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((prev) => (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-[#1a0208] relative overflow-hidden border-t border-[#d4af37]/30 royal-pattern">
      {/* Background circular aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#d4af37]/10 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Header */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#3d0615] border border-[#d4af37] text-[#fef08a] text-xs font-mono uppercase tracking-[0.25em] mb-4 font-bold shadow-md">
          <Image className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>Circular Kaleidoscope of Cherished Moments</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-white font-normal leading-tight mb-4">
          A Lifetime of <span className="gold-foil-text italic font-serif">Priceless Memories</span>
        </h2>
        <p className="text-amber-100/80 text-sm sm:text-base font-serif font-light max-w-2xl mx-auto mb-16">
          Every circular medallion holds twenty-five years of shared bliss, smiles, travels, and warmth. Click any frame to expand.
        </p>

        {/* Circular Medallion Photo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6 sm:gap-10 max-w-5xl mx-auto">
          {GALLERY_PHOTOS.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => setActivePhotoIndex(index)}
              className="group relative cursor-pointer flex flex-col items-center"
            >
              {/* Outer Circular Ornate Ring */}
              <div className="relative w-36 h-36 sm:w-56 sm:h-56 rounded-full p-2 bg-gradient-to-br from-[#d4af37] via-[#f5d77f] to-[#700b21] shadow-[0_10px_30px_rgba(0,0,0,0.8)] group-hover:scale-108 transition-all duration-500 group-hover:shadow-[0_0_35px_rgba(212,175,55,0.7)]">
                <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#1a0208] relative bg-black">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-115"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-[#d4af37]/40 backdrop-blur-md flex items-center justify-center text-[#fef08a] border border-[#d4af37]">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Floating Heart Medallion */}
                <div className="absolute -bottom-1 right-2 w-8 h-8 rounded-full bg-[#3d0615] border border-[#d4af37] flex items-center justify-center text-[#d4af37] shadow group-hover:scale-125 transition-transform">
                  <Heart className="w-4 h-4 fill-[#d4af37]" />
                </div>
              </div>

              {/* Caption Underneath */}
              <div className="mt-3 text-center">
                <h4 className="font-serif text-base sm:text-lg text-white font-bold group-hover:text-[#fef08a] transition-colors">
                  {photo.title}
                </h4>
                <p className="text-amber-200/70 text-xs font-serif font-light mt-0.5 line-clamp-1 max-w-[180px]">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhotoIndex !== null && GALLERY_PHOTOS[activePhotoIndex] && (
          <div
            onClick={() => setActivePhotoIndex(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
          >
            <button
              onClick={() => setActivePhotoIndex(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-[#fef08a] transition-all cursor-pointer z-50 border border-[#d4af37]/40"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={handlePrevPhoto}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-[#fef08a] transition-all cursor-pointer z-50 border border-[#d4af37]/40"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={handleNextPhoto}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-[#fef08a] transition-all cursor-pointer z-50 border border-[#d4af37]/40"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[85vh] w-full flex flex-col items-center justify-center"
            >
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#d4af37] shadow-[0_25px_70px_rgba(0,0,0,0.9)] max-h-[70vh] bg-black">
                <img
                  src={GALLERY_PHOTOS[activePhotoIndex].image}
                  alt={GALLERY_PHOTOS[activePhotoIndex].title}
                  className="w-full h-full max-h-[70vh] object-contain"
                />
              </div>

              <div className="mt-4 text-center max-w-xl text-white">
                <h3 className="font-serif text-2xl font-bold text-[#fef08a]">
                  {GALLERY_PHOTOS[activePhotoIndex].title}
                </h3>
                <p className="font-serif text-amber-100 text-sm font-light mt-1">
                  {GALLERY_PHOTOS[activePhotoIndex].caption}
                </p>
                <span className="inline-block mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#d4af37]">
                  {activePhotoIndex + 1} of {GALLERY_PHOTOS.length}
                </span>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CircularPhotoKaleidoscope;
