
import React from 'react';
import { motion } from 'framer-motion';

export default function FinalCTA() {
  return (
    <section className="py-40 px-6 relative overflow-hidden bg-coffee-bg">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_#5A4034_1px,_transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ repeat: Infinity, duration: 10 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-coffee-accent/10 rounded-full blur-[100px]"
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-coffee-accent text-3xl mb-8 block"
        >
          ✦
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-8xl font-bold text-coffee-text mb-8 tracking-tight font-serif"
        >
          Find Your Perfect<br/>Coffee Ritual
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-coffee-muted mb-16 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Join our community of enthusiasts and experience the art of coffee craftsmanship delivered to your doorstep.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-5 bg-gradient-to-r from-coffee-accent to-[#3D8B7F] text-white rounded-full text-lg font-bold shadow-2xl shadow-coffee-accent/20 transition-all duration-300 w-full sm:w-auto"
          >
            Explore Full Menu
          </motion.button>
          
          <motion.button
            whileHover={{ backgroundColor: 'rgba(245, 230, 211, 0.1)' }}
            className="px-12 py-5 border border-coffee-border text-coffee-text rounded-full text-lg font-bold transition-all duration-300 w-full sm:w-auto"
          >
            Our Roastery
          </motion.button>
        </motion.div>
      </div>

      {/* Footer-like simple info */}
      <div className="mt-40 pt-12 border-t border-coffee-border/30 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-bold tracking-[0.3em] uppercase text-coffee-muted">
        <span>Artisan Coffee Roasters &copy; 2024</span>
        <div className="flex gap-8">
           <a href="#" className="hover:text-coffee-accent transition-colors">Privacy</a>
           <a href="#" className="hover:text-coffee-accent transition-colors">Terms</a>
           <a href="#" className="hover:text-coffee-accent transition-colors">Instagram</a>
        </div>
      </div>
    </section>
  );
}
