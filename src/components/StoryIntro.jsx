import React from 'react';
import { Heart, Sparkles, Feather, Coffee } from 'lucide-react';

const StoryIntro = () => {
  const stats = [
    { number: '25', unit: 'Glorious Years', desc: 'Of Sacred Vows' },
    { number: '9,131+', unit: 'Days Together', desc: 'Hand in Hand' },
    { number: '219K+', unit: 'Hours of Smiles', desc: 'Family Laughter' },
    { number: '∞', unit: 'Sweet Memories', desc: 'One Unbreakable Love' },
  ];

  return (
    <section id="story" className="py-24 bg-[#26020b] relative overflow-hidden royal-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#3d0615] border border-[#d4af37]/40 text-[#fef08a] text-xs font-mono uppercase tracking-[0.25em] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Honoring Sanjana &amp; Susmit</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-white font-normal leading-tight mb-5">
            A Quarter Century of{' '}
            <span className="font-serif italic gold-foil-text">Sacred Devotion</span>
          </h2>
          <p className="font-serif text-amber-100/90 text-base sm:text-lg font-light leading-relaxed">
            Twenty-five years ago in <strong className="text-[#fef08a] font-semibold">Midnapore</strong>, Sanjana and Susmit began a life filled with quiet sacrifices, unconditional devotion, and an open home that always welcomes family arriving from <strong className="text-[#fef08a] font-semibold">Kolkata</strong> with warm smiles and sweet treats.
          </p>
        </div>

        {/* Narrative Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-16">
          {/* Card 1 */}
          <div className="royal-wine-card p-8 sm:p-10 rounded-3xl relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/20 border border-[#d4af37]/50 flex items-center justify-center text-[#fef08a] mb-6">
                <Feather className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium">
                The Pillars of Our Family
              </h3>
              <p className="text-amber-100/80 font-serif font-light leading-relaxed text-sm sm:text-base">
                From their earliest days to raising their family in Midnapore, they have stood shoulder-to-shoulder through every turn of life. Sanjana&apos;s gentle warmth and Susmit&apos;s steadfast patience have made their house a true home.
              </p>
              <p className="text-amber-100/80 font-serif font-light leading-relaxed text-sm sm:text-base">
                Whenever relatives visit from Kolkata, the house instantly fills with the aroma of freshly cooked feast, sweet sandesh, and cheerful adda.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-[#d4af37]/20 flex items-center gap-3 text-[#fef08a] text-xs font-mono tracking-wider uppercase font-bold">
              <Heart className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />
              <span>Unconditional Love &amp; Lifelong Devotion</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="royal-gold-card p-8 sm:p-10 rounded-3xl relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/25 border border-[#d4af37] flex items-center justify-center text-[#fef08a] mb-6">
                <Coffee className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium">
                The Joy in Every Small Moment
              </h3>
              <p className="text-amber-100/80 font-serif font-light leading-relaxed text-sm sm:text-base">
                True romance isn&apos;t just about big occasions — it&apos;s Susmit making sure Sanjana gets her evening tea just the way she likes it, Sanjana keeping Susmit&apos;s favorite sweets aside during Puja, and the warmth they share each morning on the verandah.
              </p>
              <p className="text-amber-100/80 font-serif font-light leading-relaxed text-sm sm:text-base">
                Twenty-five years have only deepened their bond. On 27th December, we gather at Bhakat Lodge to celebrate this inspirational couple!
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-[#d4af37]/30 flex items-center gap-3 text-[#fef08a] text-xs font-mono tracking-wider uppercase font-bold">
              <Sparkles className="w-4 h-4 text-[#d4af37]" />
              <span>Bhakat Lodge • 27 December • From 7:00 PM</span>
            </div>
          </div>
        </div>

        {/* Milestone Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 sm:p-8 rounded-3xl bg-[#3d0615]/90 border border-[#d4af37]/40 shadow-xl">
          {stats.map((item, idx) => (
            <div key={idx} className="text-center p-3">
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#fef08a]">
                {item.number}
              </div>
              <div className="font-serif text-sm sm:text-base text-white font-bold mt-1">
                {item.unit}
              </div>
              <div className="text-[11px] font-mono text-[#d4af37] uppercase tracking-wider mt-0.5 font-semibold">
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoryIntro;
