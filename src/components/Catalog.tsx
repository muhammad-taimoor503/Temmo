import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';
import type { WatchCollection } from '../types';
import ProductCard from './ProductCard';

const categories: { key: WatchCollection | 'all'; label: string }[] = [
  { key: 'all', label: 'All Timepieces' },
  { key: 'automatic', label: 'Automatic' },
  { key: 'chronograph', label: 'Chronograph' },
  { key: 'limited-edition', label: 'Limited Edition' },
];

export default function Catalog() {
  const [active, setActive] = useState<WatchCollection | 'all'>('all');

  const filtered = useMemo(
    () => active === 'all' ? products : products.filter(p => p.collection === active),
    [active]
  );

  return (
    <section id="shop" className="catalog">
      <div className="catalog__header">
        <motion.span
          className="section-eyebrow section-eyebrow--center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          The Collection
        </motion.span>
        <motion.h2
          className="section-title section-title--center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Timepieces engineered to outlast trends
        </motion.h2>
        <motion.div
          className="catalog__filters"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {categories.map(cat => (
            <button
              key={cat.key}
              className={`filter-pill ${active === cat.key ? 'filter-pill--active' : ''}`}
              onClick={() => setActive(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>
      </div>

      <div className="catalog__grid">
        <AnimatePresence mode="popLayout">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
