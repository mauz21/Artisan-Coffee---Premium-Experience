
import React from 'react';
import { motion } from 'framer-motion';
import { CoffeeProduct } from '../types';

interface ProductCardProps {
  product: CoffeeProduct;
  index: number;
  // Explicitly add key to satisfy strict TypeScript checking during list rendering
  key?: React.Key;
}

// Individual product card component with motion-enhanced interactions and premium styling
export default function ProductCard({ product, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group bg-coffee-secondary/40 backdrop-blur-md rounded-3xl p-6 border border-coffee-border hover:border-coffee-accent/50 transition-all duration-500"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-1.5 px-3 py-1 bg-black/20 rounded-full border border-white/5">
          <span className="text-coffee-gold text-sm">★</span>
          <span className="text-coffee-text font-semibold text-xs">{product.rating}</span>
        </div>
        <div className="text-coffee-text/40 text-[10px] font-bold tracking-widest uppercase">
          Artisan Selection
        </div>
      </div>

      <div className="relative w-full aspect-square bg-coffee-primary/50 rounded-2xl mb-6 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-bg/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <h3 className="text-2xl font-bold text-coffee-text mb-2 font-serif tracking-tight">
        {product.name}
      </h3>
      <p className="text-sm text-coffee-muted mb-6 line-clamp-2 leading-relaxed font-light">
        {product.description}
      </p>

      <div className="flex items-center justify-between mt-auto">
        <span className="text-3xl font-bold text-coffee-text tracking-tight">
          {product.price}
        </span>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 rounded-full bg-gradient-to-br from-coffee-accent to-[#3D8B7F] flex items-center justify-center shadow-lg shadow-coffee-accent/20 hover:shadow-coffee-accent/40 transition-all duration-300"
        >
          <span className="text-white text-3xl font-light">+</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
