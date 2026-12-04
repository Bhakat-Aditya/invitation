import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, Heart, Sparkles, Calendar } from 'lucide-react';
import { soundPlayer } from '../utils/audio';
import { scrollToTarget } from '../utils/smoothScroll';

const Navbar = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = soundPlayer.subscribe(({ isPlaying }) => {
      setIsPlaying(isPlaying);
    });

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      unsubscribe();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = (selector) => {
    setMobileMenuOpen(false);
    scrollToTarget(selector);
  };

  const navLinks = [
    { name: 'Our Story', href: '#story' },
    { name: '25-Year Journey', href: '#timeline' },
    { name: 'Movie Reel', href: '#reel' },
    { name: 'Photo Album', href: '#gallery' },
    { name: 'Celebration Flow', href: '#itinerary' },
    { name: 'Kolkata to Midnapore', href: '#travel' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#090b11]/85 backdrop-blur-xl border-b border-amber-500/20 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.7)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Monogram / Brand */}
          <button
            onClick={() => handleNavClick('#hero')}
            className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full border border-amber-400/60 flex items-center justify-center bg-gradient-to-br from-amber-400/20 to-slate-400/10 shadow-[0_0_15px_rgba(245,158,11,0.2)] group-hover:scale-105 transition-transform">
              <span className="font-serif font-bold text-amber-300 text-lg">25</span>
            </div>
            <div>
              <p className="font-serif text-sm tracking-[0.25em] uppercase text-stone-200 group-hover:text-amber-300 transition-colors">
                Mom & Dad
              </p>
              <p className="text-[10px] tracking-[0.3em] uppercase text-amber-400/90 font-mono">
                Silver Jubilee • Midnapore
              </p>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-xs uppercase tracking-[0.18em] text-stone-300/90 hover:text-amber-300 transition-all duration-300 relative group cursor-pointer"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-gradient-to-r from-amber-400 to-slate-200 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Actions: Audio Toggle & RSVP CTA */}
          <div className="flex items-center gap-3">
            {/* Music Button */}
            <button
              onClick={() => soundPlayer.togglePlay()}
              aria-label="Toggle ambient music"
              className="px-3.5 py-1.5 rounded-full border border-amber-400/40 bg-amber-950/20 hover:bg-amber-900/40 text-amber-200 text-xs flex items-center gap-2 transition-all cursor-pointer shadow-[0_0_12px_rgba(245,158,11,0.15)] group"
            >
              {isPlaying ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  <span className="hidden sm:inline font-mono text-[11px] tracking-wider">Music On</span>
                  <div className="flex items-center gap-[2px] h-3">
                    <span className="w-0.5 h-full bg-amber-400 animate-[bounce_1s_infinite_100ms]" />
                    <span className="w-0.5 h-2 bg-amber-300 animate-[bounce_1s_infinite_300ms]" />
                    <span className="w-0.5 h-full bg-amber-400 animate-[bounce_1s_infinite_200ms]" />
                  </div>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-stone-400 group-hover:text-amber-300" />
                  <span className="hidden sm:inline font-mono text-[11px] tracking-wider text-stone-400 group-hover:text-amber-200">Play Song</span>
                </>
              )}
            </button>

            {/* RSVP Button */}
            <button
              onClick={() => handleNavClick('#rsvp')}
              className="hidden sm:flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-stone-950 font-medium text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(245,158,11,0.35)] hover:shadow-[0_0_25px_rgba(245,158,11,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer font-sans"
            >
              <Heart className="w-3.5 h-3.5 fill-stone-950 text-stone-950" />
              <span>Send Blessings</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg border border-stone-800 text-stone-300 hover:text-amber-300 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-[#06070a]/95 backdrop-blur-2xl flex flex-col justify-center px-8 py-12 transition-all">
          <div className="flex flex-col gap-6 text-center">
            <span className="text-amber-400 text-xs font-mono tracking-[0.3em] uppercase">Navigation</span>
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="font-serif text-2xl text-stone-200 hover:text-amber-300 transition-colors py-2"
              >
                {link.name}
              </button>
            ))}
            <div className="pt-6 border-t border-stone-800 flex flex-col gap-4">
              <button
                onClick={() => handleNavClick('#rsvp')}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-black font-semibold text-sm tracking-wider uppercase shadow-lg"
              >
                Send RSVP &amp; Wishes
              </button>
              <button
                onClick={() => handleNavClick('#travel')}
                className="w-full py-3 rounded-full border border-amber-400/40 text-amber-300 text-xs tracking-wider uppercase font-mono"
              >
                Travel Route from Kolkata
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
