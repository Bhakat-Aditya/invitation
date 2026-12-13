import React from 'react';

const KineticMarquee = () => {
  const line1 = [
    '25 YEARS OF UNCONDITIONAL LOVE',
    'THE SILVER JUBILEE CELEBRATION',
    'SANJANA & SUSMIT BHAKAT',
    'BHAKAT LODGE • MIDNAPORE',
    '27TH DECEMBER FROM 7:00 PM',
    'A NIGHT OF MUSIC, DANCE & DELICACIES',
  ];

  const line2 = [
    'WARMLY WELCOMING OUR BELOVED RELATIVES FROM KOLKATA',
    'TWO HEARTS • ONE BEAUTIFUL 25-YEAR JOURNEY',
    'KHAPRAIL BAZAR • HABIBPUR PHADI • MIDNAPORE',
    'SAVE THE DATE • 27 DEC 7:00 PM',
    'CHEERS TO 25 YEARS DOWN & FOREVER TO GO',
  ];

  return (
    <div className="py-6 bg-[#1a0208] overflow-hidden border-y border-[#d4af37]/40 select-none space-y-2.5">
      {/* Track 1: Moving Left */}
      <div className="flex w-max animate-[marquee_38s_linear_infinite] hover:[animation-play-state:paused]">
        {[...line1, ...line1, ...line1].map((text, idx) => (
          <div key={idx} className="flex items-center gap-6 mx-4">
            <span className="font-serif text-xl sm:text-2xl md:text-3xl uppercase tracking-[0.2em] font-normal text-[#fef08a] whitespace-nowrap">
              {text}
            </span>
            <span className="text-[#d4af37] text-lg">🪔</span>
          </div>
        ))}
      </div>

      {/* Track 2: Moving Right */}
      <div className="flex w-max animate-[marquee-reverse_42s_linear_infinite] hover:[animation-play-state:paused]">
        {[...line2, ...line2, ...line2].map((text, idx) => (
          <div key={idx} className="flex items-center gap-6 mx-4">
            <span className="font-serif italic text-lg sm:text-xl md:text-2xl tracking-[0.15em] text-[#fde68a] whitespace-nowrap">
              {text}
            </span>
            <span className="text-[#f5d77f] text-sm">✨</span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
      `}</style>
    </div>
  );
};

export default KineticMarquee;
