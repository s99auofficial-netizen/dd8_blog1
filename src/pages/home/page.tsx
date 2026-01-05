
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import LiveTransactions from './components/LiveTransactions';
import GameCategories from './components/GameCategories';
import Promotions from './components/Promotions';
import Testimonials from './components/Testimonials';
import Partners from './components/Partners';
import Footer from './components/Footer';

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header>
        <h1 style={{ position: 'absolute', left: '-9999px' }}>DD8AU Online Casino Australia - Slot Games, Live Casino, Sportsbook</h1>
      </header>
      <main className="min-h-screen bg-white">
        <Navbar scrolled={scrolled} />
        <Hero />
        <Features />
        <Services />
        <LiveTransactions />
        <GameCategories />
        <Promotions />
        <Testimonials />
        <Partners />
        <Footer />
      </main>
    </>
  );
}
