import React from 'react';
import { MapPin, Navigation, Train, Car, Home, Phone, ExternalLink, Compass } from 'lucide-react';

const TravelAndVenue = () => {
  const googleMapsUrl = 'https://maps.app.goo.gl/hXdk5tMuxCzrPkFQ8';

  return (
    <section id="travel" className="py-24 bg-[#26020b] relative overflow-hidden border-t border-[#d4af37]/30 royal-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#3d0615] border border-[#d4af37] text-[#fef08a] text-xs font-mono uppercase tracking-[0.25em] mb-4 font-bold">
            <Compass className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Venue &amp; Kolkata Travel Route</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-white font-normal leading-tight mb-4">
            Welcoming You to <span className="gold-foil-text italic font-serif">Bhakat Lodge, Midnapore</span>
          </h2>
          <p className="text-amber-100/80 text-sm sm:text-base font-serif font-light">
            To all our beloved relatives and friends traveling from <strong className="text-[#fef08a] font-semibold">Kolkata</strong> and other cities — here is the exact location, address, and smooth travel route to reach the party on 27th December!
          </p>
        </div>

        {/* Official Venue Card */}
        <div className="royal-wine-card p-8 sm:p-12 rounded-3xl border-2 border-[#d4af37] mb-12 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/20 border border-[#d4af37] text-[#fef08a] text-xs font-mono uppercase tracking-wider font-bold">
                <span>📍 Official Party Venue</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl text-white font-bold">
                Bhakat Lodge
              </h3>
              <p className="text-[#fde68a] font-serif text-lg font-medium">
                Habibpur Phadi, Midnapore
              </p>

              <div className="space-y-2.5 pt-2">
                <div className="flex items-start gap-3 text-sm text-amber-100">
                  <MapPin className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-semibold">Full Address:</strong>
                    <span>Mamev Rd, Khaprail Bazar, Midnapore, West Bengal 721101</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm text-amber-100">
                  <Navigation className="w-5 h-5 text-[#d4af37] shrink-0" />
                  <span>Around ~125 km from Kolkata via NH16 (approx. 2.5 - 3 hours)</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f5d77f] to-[#b45309] text-[#26020b] font-bold text-xs tracking-wider uppercase flex items-center gap-2.5 shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  <MapPin className="w-4 h-4 fill-[#26020b]" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <span className="text-xs font-mono text-[#fef08a] font-bold bg-[#3d0615] px-3 py-2 rounded-lg border border-[#d4af37]">
                  Party starts: 27 Dec, 5:00 PM
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#d4af37] aspect-video lg:aspect-square bg-black shadow-xl group">
                <img
                  src="/1.jpg"
                  alt="Celebration Venue in Midnapore"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex items-end p-6">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-[#d4af37] text-[#26020b] font-mono text-xs font-bold shadow">
                      Midnapore Venue
                    </span>
                    <p className="font-serif text-white text-xl mt-2 font-bold">Bhakat Lodge, Khaprail Bazar</p>
                    <p className="text-xs text-[#fef08a]">Mamev Rd, Midnapore 721101</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Travel Options Grid for Kolkata Guests */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Option 1: By Road */}
          <div className="royal-wine-card p-8 rounded-3xl border border-[#d4af37]/40">
            <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/20 border border-[#d4af37] flex items-center justify-center text-[#fef08a] mb-6">
              <Car className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-2xl text-white font-bold mb-3">
              By Road from Kolkata (NH16)
            </h4>
            <p className="text-amber-100/80 text-sm font-serif font-light leading-relaxed mb-4">
              A smooth 4-lane expressway drive from Kolkata via Vidyasagar Setu &rarr; Kona Expressway &rarr; NH16 (via Kolaghat &amp; Kharagpur bypass) &rarr; Midnapore Town &rarr; Khaprail Bazar / Habibpur Phadi.
            </p>
            <ul className="space-y-2 text-xs text-[#fde68a] font-mono">
              <li className="flex items-center gap-2">
                <span className="text-[#d4af37] font-bold">✓</span> Estimated driving time: 2.5 to 3 hours
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#d4af37] font-bold">✓</span> Popular snacks stop: Kolaghat Express Highway food plazas
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#d4af37] font-bold">✓</span> Parking space available near Bhakat Lodge
              </li>
            </ul>
          </div>

          {/* Option 2: By Train */}
          <div className="royal-wine-card p-8 rounded-3xl border border-[#d4af37]/40">
            <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/20 border border-[#d4af37] flex items-center justify-center text-[#fef08a] mb-6">
              <Train className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-2xl text-white font-bold mb-3">
              By Train (Howrah to Midnapore)
            </h4>
            <p className="text-amber-100/80 text-sm font-serif font-light leading-relaxed mb-4">
              Frequent superfast and local trains connect Howrah Junction to Midnapore (MDN) and Kharagpur Junction (KGP).
            </p>
            <ul className="space-y-2 text-xs text-[#fde68a] font-mono">
              <li className="flex items-center gap-2">
                <span className="text-[#d4af37] font-bold">✓</span> Popular trains: Rupasi Bangla, Dhauli Express, Howrah-Midnapore Local
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#d4af37] font-bold">✓</span> Distance from Midnapore Railway Station to Bhakat Lodge: ~10 mins by toto/auto
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#d4af37] font-bold">✓</span> Toto / Autos easily available at station exit
              </li>
            </ul>
          </div>
        </div>

        {/* Guest Accommodations & Helpline */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#3d0615] border border-[#d4af37] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#d4af37] text-[#26020b] flex items-center justify-center shrink-0">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-serif text-lg text-white font-bold">Rest &amp; Stay Arrangements</h5>
              <p className="text-amber-100/80 text-xs font-serif font-light">
                Rest rooms and comfortable accommodations have been arranged in Midnapore for relatives staying overnight.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-5 py-2.5 rounded-xl bg-[#26020b] border border-[#d4af37] text-[#fef08a] text-xs font-mono flex items-center gap-2 font-bold shadow-sm">
              <Phone className="w-4 h-4 text-[#d4af37]" />
              <span>Host Family Helpline: +91 98765 43210</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TravelAndVenue;
