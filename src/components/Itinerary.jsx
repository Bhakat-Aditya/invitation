import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Sparkles, Utensils, Music, HeartHandshake, Wine, Gift } from 'lucide-react';

const Itinerary = () => {
  const events = [
    {
      time: '07:00 PM',
      title: 'Grand Welcome & Shehnai Melodies',
      subtitle: 'Warm Bengali Reception & Welcome Drinks',
      description:
        'Welcoming our beloved family and friends from Kolkata, Midnapore, and afar with traditional Chandan tilak, fragrant flower garlands, shehnai tunes, and refreshing welcome drinks.',
      icon: HeartHandshake,
      badge: 'Arrival & Welcome',
      accent: 'border-amber-400/50 text-amber-300',
    },
    {
      time: '07:45 PM',
      title: 'Vow Renewal & Silver Ring Exchange',
      subtitle: 'Reaffirming 25 Years of Eternal Devotion',
      description:
        'Sanjana and Susmit reaffirm their sacred vows surrounded by the warmth and blessings of all loved ones, exchanging commemorative silver rings.',
      icon: Sparkles,
      badge: 'Milestone Ritual',
      accent: 'border-slate-300/60 text-slate-200',
    },
    {
      time: '08:30 PM',
      title: 'Grand Cake Cutting & Memory Toast',
      subtitle: 'Audio-Visual Tribute & Family Speeches',
      description:
        'Gather around as Sanjana & Susmit cut the tiered Silver Jubilee cake. We premiere a heartwarming video tribute looking back at 25 golden years, followed by heartfelt toasts.',
      icon: Wine,
      badge: 'Celebration Toast',
      accent: 'border-amber-400/50 text-amber-300',
    },
    {
      time: '09:15 PM',
      title: 'The Royal Banquet Feast',
      subtitle: 'Lavish Bengali & Mughlai Gala Dinner',
      description:
        'Indulge in a royal spread featuring Midnapore specialities, fragrant Basanti Pulao, Kolkata-style delicacies, fish and mutton delicacies, vegetarian delights, and traditional Mishti Doi & Rasgullas.',
      icon: Utensils,
      badge: 'Dinner & Delicacies',
      accent: 'border-amber-500/50 text-amber-400',
    },
    {
      time: '09:30 PM',
      title: 'Music Extravaganza & Starlight Dancing',
      subtitle: 'Open Dance Floor, Live Sangeet & Sparklers',
      description:
        'Celebrate the night away with music spanning nostalgic 90s romance hits to vibrant dance beats, concluding with golden sparklers and memories to cherish forever.',
      icon: Music,
      badge: 'Dance & Fireworks',
      accent: 'border-rose-400/50 text-rose-300',
    },
  ];

  return (
    <section id="itinerary" className="py-24 bg-[#07080c] relative overflow-hidden">
      {/* Decorative ambient beams */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900/90 border border-amber-400/40 text-amber-300 text-xs font-mono uppercase tracking-[0.25em] mb-4">
            <Clock className="w-3.5 h-3.5" />
            <span>Evening Schedule • 27th December</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-stone-100 font-normal leading-tight mb-4">
            The Flow of <span className="silver-gradient-text italic font-serif">Celebration</span>
          </h2>
          <p className="text-stone-300/80 text-sm sm:text-base font-light">
            Every minute of this joyous evening is planned to celebrate love, family bonding, and unforgettable memories.
          </p>
        </div>

        {/* Vertical Timeline Tree */}
        <div className="relative border-l-2 border-stone-800 ml-4 sm:ml-32 pl-6 sm:pl-10 space-y-12">
          {events.map((evt, idx) => {
            const Icon = evt.icon;
            return (
              <motion.div
                key={evt.time}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative group"
              >
                {/* Node circle on timeline */}
                <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#0d0e17] border-2 border-amber-400 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.6)] group-hover:scale-125 transition-transform">
                  <div className="w-2 h-2 rounded-full bg-amber-300" />
                </div>

                {/* Left Time Badge (desktop) */}
                <div className="hidden sm:block absolute -left-36 top-1 text-right w-24">
                  <span className="font-serif font-bold text-amber-300 text-base">
                    {evt.time}
                  </span>
                  <span className="block text-[10px] font-mono text-stone-500 uppercase tracking-wider">
                    27 Dec
                  </span>
                </div>

                {/* Event Card */}
                <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 hover:border-amber-400/40 transition-all duration-300 shadow-xl group-hover:translate-x-1">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="sm:hidden font-mono text-amber-400 text-xs font-bold tracking-wider px-2.5 py-1 rounded bg-amber-500/10 border border-amber-400/20">
                      {evt.time}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-white/5 border border-white/15 text-stone-300">
                      {evt.badge}
                    </span>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-400/30 items-center justify-center text-amber-300 shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl text-stone-100 font-medium group-hover:text-amber-300 transition-colors">
                        {evt.title}
                      </h3>
                      <p className="font-serif italic text-amber-300/80 text-sm mb-2">
                        {evt.subtitle}
                      </p>
                      <p className="text-stone-300/80 text-sm font-light leading-relaxed">
                        {evt.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Itinerary;
