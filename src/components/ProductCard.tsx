import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Check, Star } from 'lucide-react';
import type { Product } from '../types';
import { useCart } from '../store/cart';

export default function ProductCard({ product, index }: { product: Product; index: number }) {
  const { addItem, lastAdded } = useCart();
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const justAdded = lastAdded === product.id;

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -8, y: x * 8 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <div
        ref={cardRef}
        className="product-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.2s ease-out',
        }}
      >
        <div className="product-card__image-wrap">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="product-card__image"
          />
          {product.badge && (
            <span className="product-card__badge">{product.badge}</span>
          )}
          <button
            className={`product-card__quick-add ${justAdded ? 'product-card__quick-add--added' : ''}`}
            onClick={() => addItem(product)}
          >
            {justAdded ? <><Check size={14} /> Added</> : <><ShoppingBag size={14} /> Add to bag</>}
          </button>
        </div>

        <div className="product-card__body">
          <div className="product-card__collection">
            {product.collection.replace('-', ' ')}
          </div>
          <div className="product-card__rating">
            <Star size={13} fill="currentColor" />
            <span>{product.rating}</span>
            <span className="product-card__rating-count">({product.reviewCount})</span>
          </div>
          <h3 className="product-card__name">{product.name}</h3>
          <p className="product-card__notes">{product.designNotes.slice(0, 2).join(' · ')}</p>
          <div className="product-card__footer">
            <span className="product-card__price">${product.price.toLocaleString()}</span>
            <span className="product-card__material">{product.caseMaterial.split(' ').slice(0, 2).join(' ')}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
