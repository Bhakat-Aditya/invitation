import React from 'react';
import { Calendar, Clock, Heart, Sparkles } from 'lucide-react';
import { COUPLE_HERO_IMAGE } from '../data/photos';

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 bg-transparent text-[#291a10] overflow-hidden"
    >
      {/* Soft warm background lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-100/40 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full relative z-10 text-center">
        
        {/* Monogram Pill */}
        <div className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full bg-white/90 shadow-sm text-amber-950 text-xs font-mono uppercase tracking-[0.25em] mb-6">
          <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
          <span className="font-semibold text-amber-950">The Silver Jubilee • 2001 – 2026</span>
          <Heart className="w-3.5 h-3.5 fill-rose-600 text-rose-600" />
        </div>

        {/* Script Intro */}
        <p className="font-script text-3xl sm:text-5xl text-amber-800 mb-3 tracking-wide">
          Celebrating 25 Years of Everlasting Love &amp; Togetherness
        </p>

        {/* Grand Vibrant Title */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal text-[#291a10] leading-[1.1] mb-6">
          Sanjana &amp; Susmit Bhakat&apos;s{' '}
          <span className="block mt-2 font-serif italic royal-gold-text font-semibold">
            25th Anniversary Party
          </span>
        </h1>

        <p className="text-stone-700 max-w-2xl mx-auto text-base sm:text-lg font-serif font-normal leading-relaxed mb-10">
          With boundless joy and gratitude, our family cordially invites you to join us as we celebrate twenty-five wonderful years of togetherness and unconditional love of <strong className="text-amber-950 font-bold">Sanjana &amp; Susmit Bhakat</strong>.
        </p>

        {/* Pure Portrait Photo Frame (COMPLETELY BORDERLESS) */}
        <div className="relative max-w-lg mx-auto mb-10 group">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] pure-photo bg-amber-50">
            <img
              src={COUPLE_HERO_IMAGE}
              alt="Sanjana & Susmit Bhakat 25th Anniversary"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-left text-white">
              <div>
                <p className="font-serif text-xl sm:text-2xl font-medium tracking-wide">Sanjana &amp; Susmit</p>
                <p className="text-xs text-amber-200 font-mono font-medium">2001 – 2026 • 25 Golden Years</p>
              </div>
            </div>
          </div>
        </div>

        {/* Core Event Information (Clean, borderless luxury cards - NO LOCATION) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-8 text-left">
          {/* Date */}
          <div className="festive-card p-4 rounded-2xl flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-white shadow-md shadow-amber-600/20 shrink-0">
              <Calendar className="w-5 h-5 text-amber-100" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-mono tracking-wider text-amber-800 font-bold">Party Date</p>
              <p className="font-serif text-lg text-[#291a10] font-bold">27th December</p>
            </div>
          </div>

          {/* Time */}
          <div className="festive-card p-4 rounded-2xl flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-white shadow-md shadow-amber-600/20 shrink-0">
              <Clock className="w-5 h-5 text-amber-100" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-mono tracking-wider text-amber-800 font-bold">Timings</p>
              <p className="font-serif text-lg text-[#291a10] font-bold">From 5:00 PM Onwards</p>
            </div>
          </div>

          {/* Occasion / Milestone */}
          <div className="festive-card p-4 rounded-2xl flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-600 to-amber-600 flex items-center justify-center text-white shadow-md shadow-rose-600/20 shrink-0">
              <Heart className="w-5 h-5 text-rose-100" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-mono tracking-wider text-amber-800 font-bold">Milestone</p>
              <p className="font-serif text-lg text-[#291a10] font-bold">The Silver Jubilee</p>
            </div>
          </div>
        </div>

        {/* Scroll Notice (NO street address) */}
        <div className="text-center text-xs text-stone-600 font-mono">
          <p className="text-amber-800 font-serif text-sm font-semibold flex items-center justify-center gap-1.5">
            Scroll down to view the photo memories ↓
          </p>
        </div>

      </div>
    </section>
  );
};

export default Hero;
