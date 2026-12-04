import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { initSmoothScroll } from './utils/smoothScroll';
import FloatingFestivalEffects from './components/FloatingFestivalEffects';
import Hero from './components/Hero';
import HorizontalTimeline from './components/HorizontalTimeline';
import CountdownTimer from './components/CountdownTimer';
import AnniversarySpecialStage from './components/AnniversarySpecialStage';
import CircularMovieReel from './components/CircularMovieReel';
import MovieEndingAnimation from './components/MovieEndingAnimation';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const lenis = initSmoothScroll();
    return () => {
      if (lenis) lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#fffcf7] text-[#291a10] overflow-x-hidden selection:bg-[#fef3c7] selection:text-[#b45309] font-sans relative">
      {/* Radiant celebratory warm glowing ambients in background */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] rounded-full festive-glow-gold pointer-events-none -z-10 blur-3xl opacity-70" />
      <div className="fixed bottom-1/4 right-10 w-[700px] h-[700px] rounded-full festive-glow-warm pointer-events-none -z-10 blur-3xl opacity-60" />
      {/* SEO & Meta Tags */}
      <Helmet>
        <title>Sanjana &amp; Susmit Bhakat 25th Silver Jubilee Anniversary Party • 27 Dec</title>
        <meta
          name="description"
          content="Cordially inviting all our beloved family, relatives and friends to Sanjana &amp; Susmit Bhakat's 25th Silver Jubilee Anniversary Party on 27th December from 5:00 PM onwards."
        />
        <meta property="og:title" content="Sanjana &amp; Susmit Bhakat's 25th Silver Jubilee Anniversary Party" />
        <meta
          property="og:description"
          content="Celebration party for Sanjana &amp; Susmit Bhakat on 27th December from 5:00 PM. All relatives and friends cordially welcome!"
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Understated Ambient Audio Controller */}
      <FloatingFestivalEffects />

      {/* Clean Natural Flow:
          1. Home Page Title Section
          2. Horizontal Scroll Lock (Just the Images)
          3. The Deadline Countdown Timer
          4. 27th December Stage: Cake Cutting & Garland Exchange
          5. Circular Animation Reel (Just the Images)
          6. Movie Ending Animation (Just the Images Film Strip)
          7. Grand Natural Footer
      */}
      <main className="w-full">
        {/* Step 1: Home page that says the title */}
        <Hero />

        {/* Step 2: Animation horizontal lock (Just the images) */}
        <HorizontalTimeline />

        {/* Step 3: The deadline countdown timer */}
        <CountdownTimer />

        {/* Step 4: 27th December Stage (Cake Cutting & Garland Exchange) */}
        <AnniversarySpecialStage />

        {/* Step 5: The circular animation reel (Just the images) */}
        <CircularMovieReel />

        {/* Step 6: Movie ending animation (Just the images) */}
        <MovieEndingAnimation />
      </main>

      {/* Step 7: Grand Footer */}
      <Footer />
    </div>
  );
}

export default App;
