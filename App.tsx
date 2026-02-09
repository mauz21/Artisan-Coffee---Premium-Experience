
import React, { useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import HeroCanvasAnimation from './components/HeroCanvasAnimation';
import ProductShowcase from './components/ProductShowcase';
import FeatureSection from './components/FeatureSection';
import FinalCTA from './components/FinalCTA';

export default function App() {
  useEffect(() => {
    // Ensure the page starts at the top on refresh
    window.onbeforeunload = function() {
      window.scrollTo(0, 0);
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const navItems = [
    { name: 'Menu', id: 'menu' },
    { name: 'Brewing', id: 'brewing' },
    { name: 'Location', id: 'location' },
    { name: 'About', id: 'about' }
  ];

  return (
    <div className="bg-[#1A0F0A] selection:bg-coffee-accent selection:text-white">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 w-full z-40 px-6 py-8 md:px-12 flex items-center justify-between pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-auto"
        >
          <span className="text-2xl font-bold font-serif text-coffee-text tracking-tighter cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Artisan<span className="text-coffee-accent">.</span>
          </span>
        </motion.div>
        
        <motion.nav 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="hidden md:flex items-center gap-10 pointer-events-auto"
        >
          {navItems.map((item) => (
            <button 
              key={item.name} 
              onClick={() => scrollToSection(item.id)}
              className="text-[10px] font-bold tracking-[0.3em] uppercase text-coffee-muted hover:text-coffee-accent transition-colors outline-none focus:outline-none"
            >
              {item.name}
            </button>
          ))}
        </motion.nav>

        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="pointer-events-auto flex items-center gap-6"
        >
           <button className="text-[10px] font-bold tracking-[0.3em] uppercase px-6 py-3 bg-white/5 rounded-full border border-white/5 hover:bg-white/10 transition-all outline-none focus:outline-none">
             Login
           </button>
        </motion.div>
      </header>

      <main>
        {/* Scroll-Triggered Hero Experience */}
        <HeroCanvasAnimation />

        {/* Dynamic Product Grid */}
        <div id="menu">
          <ProductShowcase />
        </div>

        {/* Feature Highlights */}
        <div id="brewing">
          <FeatureSection />
        </div>

        {/* Placeholder IDs for other sections to prevent errors if scrolled to */}
        <div id="location" />
        <div id="about" />

        {/* Concluding Experience */}
        <FinalCTA />
      </main>
    </div>
  );
}
