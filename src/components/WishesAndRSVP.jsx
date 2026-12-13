import React, { useState } from 'react';
import { Heart, Sparkles, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

const WishesAndRSVP = () => {
  const [name, setName] = useState('');
  const [wish, setWish] = useState('');
  const [sent, setSent] = useState(false);

  const handleSendWish = (e) => {
    e.preventDefault();
    if (!wish.trim()) return;
    setSent(true);
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#d4af37', '#f5d77f', '#fef08a', '#e11d48'],
    });
  };

  return (
    <section id="rsvp" className="py-24 bg-[#21020a] relative overflow-hidden border-t border-[#d4af37]/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        {/* Sacred / Family Note Header */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#3d0615] border border-[#d4af37] text-[#fef08a] text-xs font-mono uppercase tracking-[0.25em] mb-4 font-bold">
          <Heart className="w-3.5 h-3.5 fill-[#d4af37] text-[#d4af37]" />
          <span>Warm Blessings &amp; Cordial Invitation</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-white font-normal leading-tight mb-4">
          Your Presence is Our Greatest <span className="gold-foil-text italic font-serif">Blessing</span>
        </h2>

        {/* Royal Letter Box */}
        <div className="royal-wine-card p-8 sm:p-12 rounded-3xl border-2 border-[#d4af37]/60 shadow-2xl text-left my-10 relative">
          <div className="space-y-4 font-serif text-base sm:text-lg text-amber-100/90 leading-relaxed font-light">
            <p className="font-script text-3xl sm:text-4xl text-[#fef08a]">
              Respected Elders, Dear Relatives &amp; Friends,
            </p>
            <p>
              Twenty-five years ago, Sanjana and Susmit began a sacred union built on mutual respect, perseverance, and boundless love. Through every joy and challenge, everyone around them has been deeply blessed by their continuous affection, warmth, and guidance.
            </p>
            <p>
              As they complete a quarter century of their golden companionship, we cordially solicit your gracious presence along with your entire family at <strong className="text-[#fef08a] font-semibold">Bhakat Lodge, Habibpur Phadi, Midnapore</strong> on <strong className="text-[#fef08a] font-semibold">27th December from 7:00 PM onwards</strong>.
            </p>
            <p className="pt-2 text-sm text-[#fde68a] font-serif italic">
              — With deepest love, reverence &amp; folded hands, the Family.
            </p>
          </div>

          {/* Simple Wish Input (Clean, elegant, non-intrusive) */}
          <div className="pt-8 mt-8 border-t border-[#d4af37]/30">
            {sent ? (
              <div className="text-center py-4 text-[#fef08a] font-serif text-lg">
                🌸 Thank you wholeheartedly for your auspicious blessings!
              </div>
            ) : (
              <form onSubmit={handleSendWish} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Your Name (e.g. Mukherjee Family, Kolkata)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-black/50 border border-[#d4af37]/40 text-white text-sm placeholder:text-stone-400 focus:outline-none focus:border-[#d4af37]"
                />
                <input
                  type="text"
                  required
                  placeholder="Write a sweet anniversary blessing for Sanjana & Susmit..."
                  value={wish}
                  onChange={(e) => setWish(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl bg-black/50 border border-[#d4af37]/40 text-white text-sm placeholder:text-stone-400 focus:outline-none focus:border-[#d4af37]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b45309] text-[#26020b] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:scale-105 transition-transform cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Wish</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WishesAndRSVP;
