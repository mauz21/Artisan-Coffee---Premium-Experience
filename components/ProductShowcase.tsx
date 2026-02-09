
import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { coffeeProducts } from '../data/products';

export default function ProductShowcase() {
  return (
    <section className="py-32 px-6 md:px-12 relative bg-coffee-bg">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-coffee-accent text-sm font-bold tracking-[0.4em] uppercase mb-4 block"
            >
              Premium Menu
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-8xl font-bold text-coffee-text leading-tight"
            >
              Our Signature<br/>Blends
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="hidden lg:block pb-4"
          >
            <p className="text-coffee-muted max-w-xs text-sm leading-relaxed font-light">
              Each cup is a masterpiece of flavor, balance, and aroma, sourced from the world's most prestigious coffee regions.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {coffeeProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
