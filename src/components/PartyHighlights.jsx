import React from 'react';
import { Sparkles, Utensils, Music, Camera, MessageSquare } from 'lucide-react';

const PartyHighlights = () => {
  const highlights = [
    {
      title: 'Grand Bengali Feast & Royal Delicacies',
      subtitle: 'From authentic flavours to rich Kolkata specialties',
      desc: 'Lavish dinner featuring traditional Bengali favorites, mutton & fish delicacies, aromatic Basanti Pulao, vegetarian delights, and legendary Mishti Doi & Rasgullas.',
      emoji: '🍛',
      icon: Utensils,
    },
    {
      title: 'Non-Stop Music, Dance & High Spirits',
      subtitle: '90s romantic hits to lively dance beats',
      desc: 'Sanjana & Susmit’s favorite romantic classics, family group dances, and festive celebrations under the Midnapore starlit sky.',
      emoji: '🎵',
      icon: Music,
    },
    {
      title: 'Photobooths & Polaroid Moments',
      subtitle: 'Capture cherished family portraits forever',
      desc: 'Dedicated photo zones with festive props, instant snaps, and family group portraits with all our beloved relatives visiting from Kolkata and Midnapore.',
      emoji: '📸',
      icon: Camera,
    },
    {
      title: 'Heartfelt Adda & Reconnecting',
      subtitle: 'Stories, laughter, and endless tea',
      desc: 'No rigid formality or functions — just pure joyful adda with childhood relatives, cousins, and lifelong family friends celebrating Sanjana & Susmit.',
      emoji: '☕',
      icon: MessageSquare,
    },
  ];

  return (
    <section className="py-24 bg-[#26020b] relative overflow-hidden royal-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#3d0615] border border-[#d4af37] text-[#fef08a] text-xs font-mono uppercase tracking-[0.25em] mb-4 font-bold shadow-sm">
            <span className="text-base">🎉</span>
            <span>Just One Grand Party • No Rigid Events</span>
            <span className="text-base">🎉</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-white font-normal leading-tight mb-4">
            An Evening of Pure <span className="gold-foil-text italic font-serif">Joy &amp; Celebration</span>
          </h2>
          <p className="text-amber-100/90 text-base sm:text-lg font-serif font-light">
            No complex schedules — just a heartwarming party starting at <strong>7:00 PM on 27th December</strong> at <strong>Bhakat Lodge, Midnapore</strong>!
          </p>
        </div>

        {/* Highlights Grid with Royal Styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="royal-wine-card p-8 rounded-3xl border border-[#d4af37]/40 hover:border-[#d4af37] shadow-lg relative overflow-hidden group flex flex-col justify-between transition-all duration-300"
              >
                {/* Floating animated sticker */}
                <div className="absolute top-4 right-4 text-3xl select-none group-hover:scale-125 transition-transform duration-300">
                  {item.emoji}
                </div>

                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/20 border border-[#d4af37] text-[#fef08a] flex items-center justify-center mb-6 shadow-md">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-serif text-2xl text-white font-bold mb-1.5 group-hover:text-[#fef08a] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[#fde68a] font-serif italic text-sm font-semibold mb-3">
                    {item.subtitle}
                  </p>
                  <p className="text-amber-100/80 text-sm font-serif font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#d4af37]/20 flex items-center gap-2 text-[#fef08a] font-mono text-xs uppercase tracking-wider font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Bhakat Lodge Midnapore • From 7:00 PM</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PartyHighlights;
