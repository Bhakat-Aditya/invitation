import React from 'react';
import { Calendar, Sparkles } from 'lucide-react';
import CakeCuttingAnimation from './CakeCuttingAnimation';
import GarlandExchangeAnimation from './GarlandExchangeAnimation';
import RingCeremonyAnimation from './RingCeremonyAnimation';

const ceremonies = [
  {
    step: 'Ceremony I',
    badge: 'Cake Cutting',
    title: 'Cutting the 25th Cake',
    subtitle: 'Sharing the first sweet slice together',
    Animation: CakeCuttingAnimation,
    accentGlow: 'from-amber-100/50',
  },
  {
    step: 'Ceremony II',
    badge: 'Garland Exchange',
    title: 'Exchanging the Garlands',
    subtitle: 'A timeless renewal of sacred vows',
    Animation: GarlandExchangeAnimation,
    accentGlow: 'from-rose-100/50',
  },
  {
    step: 'Ceremony III',
    badge: 'Ring Ceremony',
    title: 'Ring Exchange',
    subtitle: 'Twenty-five years sealed in silver & gold',
    Animation: RingCeremonyAnimation,
    accentGlow: 'from-amber-100/50',
  },
];

const AnniversarySpecialStage = () => {
  return (
    <section
      id="december-27-stage"
      className="py-24 bg-transparent relative overflow-hidden text-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Prominent "27th December" Header */}
        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/90 border border-amber-200/70 shadow-sm text-amber-950 text-xs font-mono uppercase tracking-[0.25em] mb-4 font-bold">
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

        {/* 3 Ceremonial Celebration Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {ceremonies.map(({ step, badge, title, subtitle, Animation, accentGlow }) => (
            <div
              key={badge}
              className="group relative bg-white/90 backdrop-blur-md rounded-3xl border border-amber-200/70 shadow-[0_18px_45px_-12px_rgba(180,83,9,0.12)] overflow-hidden flex flex-col items-center justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_55px_-12px_rgba(180,83,9,0.18)]"
            >
              {/* Top gold foil accent line */}
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-amber-400/80 to-transparent" />

              {/* Soft radial backdrop glow inside card */}
              <div
                className={`pointer-events-none absolute top-14 inset-x-6 h-44 rounded-full bg-radial ${accentGlow} to-transparent blur-2xl opacity-70`}
              />

              <div className="relative z-10 w-full p-6 sm:p-7 flex flex-col items-center">
                {/* Step & Ceremony Pill */}
                <div className="flex flex-col items-center gap-1.5 mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-800/70 font-semibold">
                    {step}
                  </span>
                  <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-amber-50/90 border border-amber-200/80">
                    <Sparkles className="w-3 h-3 text-amber-600" />
                    <span className="text-[11px] font-mono text-amber-950 uppercase tracking-[0.18em] font-bold">
                      {badge}
                    </span>
                  </div>
                </div>

                {/* Bespoke Animated Illustration */}
                <div className="w-full flex items-center justify-center my-2 transition-transform duration-500 group-hover:scale-[1.03]">
                  <Animation />
                </div>

                {/* Divider & Title */}
                <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-amber-300 to-transparent my-3" />

                <h3 className="font-serif text-xl sm:text-2xl text-[#291a10] font-bold tracking-wide">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm font-serif italic text-amber-900/75 mt-1">
                  {subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AnniversarySpecialStage;
