import React from 'react';
import { Heart, Calendar, MapPin, ExternalLink } from 'lucide-react';

const Footer = () => {
  const googleMapsUrl = 'https://maps.app.goo.gl/hXdk5tMuxCzrPkFQ8';

  return (
    <footer className="bg-transparent text-[#291a10] py-20 text-center select-none relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        
        {/* Monogram Seal (Clean, borderless, soft shadow) */}
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mx-auto mb-5 shadow-md shadow-amber-600/20">
          <span className="font-serif font-bold text-2xl text-white">25</span>
        </div>

        <p className="font-script text-3xl sm:text-5xl text-amber-900 mb-2">
          Forever Grateful &amp; Blessed
        </p>

        <h3 className="font-serif text-3xl sm:text-5xl text-[#291a10] font-normal mb-3">
          See You in <span className="royal-gold-text font-bold">Midnapore</span>
        </h3>

        <p className="text-stone-700 max-w-md mx-auto text-base sm:text-lg font-serif mb-8">
          27th December • From 5:00 PM Onwards at{' '}
          <strong className="text-amber-950 font-bold">Bhakat Lodge</strong>
        </p>

        {/* Venue & Maps Reminder Pill (Borderless, clean shadow) */}
        <div className="inline-flex flex-wrap items-center justify-center gap-4 px-7 py-3 rounded-full bg-white text-xs sm:text-sm font-mono mb-10 shadow-md shadow-stone-900/5">
          <span className="flex items-center gap-2 text-amber-900 font-bold">
            <Calendar className="w-4 h-4 text-amber-600" />
            27th December • 5:00 PM
          </span>
          <span className="text-stone-300">•</span>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-stone-800 hover:text-amber-700 transition-colors font-semibold underline"
          >
            <MapPin className="w-4 h-4 text-rose-600" />
            Bhakat Lodge, Khaprail Bazar, Midnapore
            <ExternalLink className="w-3.5 h-3.5 text-amber-600 ml-0.5" />
          </a>
        </div>

        {/* Bottom Signature */}
        <div className="pt-8 text-xs text-stone-500 font-sans flex flex-col sm:flex-row items-center justify-between gap-4 font-medium">
          <p>© 2001–2026 The Silver Jubilee Celebration • Sanjana &amp; Susmit Bhakat</p>
          <p className="flex items-center gap-1.5 text-amber-950 font-semibold">
            Made with pure love for Mom &amp; Dad <Heart className="w-4 h-4 fill-rose-600 text-rose-600" />
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
