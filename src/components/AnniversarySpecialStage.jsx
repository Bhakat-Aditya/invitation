import React from 'react';
import { Calendar, Sparkles } from 'lucide-react';
import CakeCuttingAnimation from './CakeCuttingAnimation';
import GarlandExchangeAnimation from './GarlandExchangeAnimation';
import RingCeremonyAnimation from './RingCeremonyAnimation';

const AnniversarySpecialStage = () => {
  return (
    <section
      id="december-27-stage"
      className="py-24 bg-transparent relative overflow-hidden text-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Prominent "27th December" Header */}
        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/90 shadow-sm text-amber-950 text-xs font-mono uppercase tracking-[0.25em] mb-4 font-bold">
          <Calendar className="w-4 h-4 text-amber-700" />
          <span>The Big Celebration Day</span>
        </div>

        <h2 className="font-serif text-5xl sm:text-7xl md:text-8xl font-normal text-[#291a10] leading-tight mb-2">
          27th <span className="royal-gold-text font-bold">December</span>
        </h2>

        <p className="font-script text-3xl sm:text-5xl text-amber-800 mb-4 tracking-wide">
          Sanjana &amp; Susmit Celebrating on Stage Together
        </p>

        <p className="text-stone-700 text-sm sm:text-base font-serif max-w-xl mx-auto mb-14 font-normal">
          Join us from 5:00 PM onwards to share in their most sacred, joyous ceremonies and blessing celebrations on stage.
        </p>

        {/* 3 Ceremonial Animations Side-by-Side (Cake Cutting, Garland Exchange, Ring Ceremony) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          
          {/* Card 1: Cake Cutting */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl shadow-[0_15px_35px_rgba(41,26,16,0.08)] flex flex-col items-center justify-between transition-all hover:shadow-[0_20px_45px_rgba(41,26,16,0.12)]">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span className="text-xs font-mono text-amber-900 uppercase tracking-wider font-bold">
                Cake Cutting
              </span>
            </div>

            {/* Transparent Animated Character GIF/SVG */}
            <div className="w-full flex items-center justify-center my-2">
              <CakeCuttingAnimation />
            </div>

            <p className="font-serif text-lg sm:text-xl text-[#291a10] font-bold pt-2">
              Cutting the 25th Cake
            </p>
          </div>

          {/* Card 2: Garland Exchange (Jaimala) */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl shadow-[0_15px_35px_rgba(41,26,16,0.08)] flex flex-col items-center justify-between transition-all hover:shadow-[0_20px_45px_rgba(41,26,16,0.12)]">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-rose-600" />
              <span className="text-xs font-mono text-rose-900 uppercase tracking-wider font-bold">
                Garland Exchange
              </span>
            </div>

            {/* Transparent Animated Character GIF/SVG */}
            <div className="w-full flex items-center justify-center my-2">
              <GarlandExchangeAnimation />
            </div>

            <p className="font-serif text-lg sm:text-xl text-[#291a10] font-bold pt-2">
              Exchanging the Garlands
            </p>
          </div>

          {/* Card 3: Ring Ceremony */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl shadow-[0_15px_35px_rgba(41,26,16,0.08)] flex flex-col items-center justify-between transition-all hover:shadow-[0_20px_45px_rgba(41,26,16,0.12)]">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              <span className="text-xs font-mono text-purple-900 uppercase tracking-wider font-bold">
                Ring Ceremony
              </span>
            </div>

            {/* Transparent Animated Character GIF/SVG */}
            <div className="w-full flex items-center justify-center my-2">
              <RingCeremonyAnimation />
            </div>

            <p className="font-serif text-lg sm:text-xl text-[#291a10] font-bold pt-2">
              The Silver Ring Exchange
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AnniversarySpecialStage;
