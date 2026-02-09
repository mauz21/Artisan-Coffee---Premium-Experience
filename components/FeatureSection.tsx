
import React from 'react';
import { motion } from 'framer-motion';
import { features } from '../data/products';

export default function FeatureSection() {
  return (
    <section className="py-32 px-6 md:px-12 relative overflow-hidden bg-gradient-to-b from-coffee-bg to-coffee-primary">
      {/* Decorative background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-coffee-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
          
          {/* Left Features */}
          <div className="space-y-12">
            {features.filter(f => f.position === 'left').map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="group"
              >
                <div className="flex items-center gap-4 mb-4">
                   <div className="h-[1px] w-8 bg-coffee-accent group-hover:w-16 transition-all duration-500" />
                   <h3 className="text-2xl font-bold text-coffee-text font-serif">{feature.title}</h3>
                </div>
                <p className="text-coffee-muted font-light leading-relaxed text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Center Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex items-center justify-center relative py-12"
          >
            <div className="relative group">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
                className="absolute inset-0 bg-gradient-to-r from-coffee-accent/20 to-amber-500/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000"
              />
              <img
                src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop"
                alt="Premium Coffee Cup"
                className="relative z-10 w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-[12px] border-coffee-secondary/80 shadow-2xl group-hover:rotate-6 transition-all duration-700"
              />
              {/* Floating Beans - Decorative */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -top-4 -right-4 z-20 w-12 h-12 opacity-80"
              >
                ✨
              </motion.div>
            </div>
          </motion.div>

          {/* Right Features */}
          <div className="space-y-12">
            {features.filter(f => f.position === 'right').map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="group text-right lg:text-left lg:ml-auto"
              >
                <div className="flex items-center lg:flex-row-reverse gap-4 mb-4 justify-end lg:justify-start">
                   <div className="h-[1px] w-8 bg-coffee-accent group-hover:w-16 transition-all duration-500" />
                   <h3 className="text-2xl font-bold text-coffee-text font-serif">{feature.title}</h3>
                </div>
                <p className="text-coffee-muted font-light leading-relaxed text-sm lg:text-right">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
