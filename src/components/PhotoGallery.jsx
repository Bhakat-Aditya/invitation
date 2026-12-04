import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Image, X, ChevronLeft, ChevronRight, ZoomIn, Heart } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/photos';

const PhotoGallery = () => {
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
    <section id="gallery" className="py-24 bg-[#21020a] relative overflow-hidden border-t border-[#d4af37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#3d0615] border border-[#d4af37] text-[#fef08a] text-xs font-mono uppercase tracking-[0.25em] mb-4 font-bold shadow-sm">
            <Image className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Cherished Album • 25 Years of Smiles</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-white font-normal leading-tight mb-4">
            A Lifetime of <span className="gold-foil-text italic font-serif">Priceless Memories</span>
          </h2>
          <p className="text-amber-100/80 text-sm sm:text-base font-serif font-light max-w-2xl mx-auto">
            A collection of laughter, journeys, and milestones. Every frame reflects twenty-five years of shared bliss.
          </p>
        </div>

        {/* Continuous Photo Wall Grid (No cluttered buttons) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {GALLERY_PHOTOS.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => setActivePhotoIndex(index)}
              className="group relative cursor-pointer"
            >
              {/* Royal Gold Frame Card */}
              <div className="royal-wine-card p-4 rounded-2xl border border-[#d4af37]/40 hover:border-[#d4af37] shadow-xl hover:shadow-[0_15px_35px_rgba(0,0,0,0.8)] transition-all duration-500 group-hover:-translate-y-2">
                <div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-black">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#d4af37]/30 backdrop-blur-md flex items-center justify-center text-[#fef08a] shadow-lg border border-[#d4af37]">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Caption underneath */}
                <div className="pt-4 px-1 flex items-start justify-between">
                  <div>
                    <h4 className="font-serif text-lg text-white font-bold group-hover:text-[#fef08a] transition-colors">
                      {photo.title}
                    </h4>
                    <p className="text-amber-200/70 text-xs font-serif font-light mt-0.5 line-clamp-1">
                      {photo.caption}
                    </p>
                  </div>
                  <span className="p-1.5 rounded-full text-[#d4af37]">
                    <Heart className="w-4 h-4 fill-[#d4af37]" />
                  </span>
                </div>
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
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#d4af37] shadow-[0_25px_70px_rgba(0,0,0,0.9)] max-h-[70vh] bg-black">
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

export default PhotoGallery;
