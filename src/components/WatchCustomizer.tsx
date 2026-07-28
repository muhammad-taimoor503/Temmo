import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { products } from '../data/products';
import type { WatchStrap } from '../types';
import WatchClock from './WatchClock';
import { useCart } from '../store/cart';

export default function WatchCustomizer() {
  const [productIndex, setProductIndex] = useState(0);
  const [dialIndex, setDialIndex] = useState(0);
  const [strap, setStrap] = useState<WatchStrap>('leather');
  const { addItem } = useCart();

  const product = products[productIndex];
  const dial = product.dialColors[dialIndex];

  const switchProduct = (index: number) => {
    setProductIndex(index);
    setDialIndex(0);
  };

  const strapLabels: Record<WatchStrap, string> = {
    leather: 'Leather',
    steel: 'Steel',
    rubber: 'Rubber',
  };

  return (
    <section id="customize" className="customizer">
      <div className="exploded__header" style={{ marginBottom: 60 }}>
        <span className="section-eyebrow section-eyebrow--center">Make it yours</span>
        <h2 className="section-title section-title--center">The customizer</h2>
        <p className="section-subtitle section-subtitle--center">
          Toggle between dial colors and strap materials. See your timepiece come to life in real time.
        </p>
      </div>

      <div className="customizer__grid">
        <div className="customizer__preview">
          <div
            className="customizer__preview-glow"
            style={{ background: `radial-gradient(circle, ${dial.value}33 0%, transparent 70%)` }}
          />
          <motion.div
            key={product.id + dial.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <WatchClock size={360} dialColor={dial.value} accentColor="#c9a96e" showGears />
          </motion.div>
        </div>

        <div className="customizer__controls">
          <div className="customizer__label">Select model</div>
          <div className="catalog__filters" style={{ justifyContent: 'flex-start', marginTop: 0 }}>
            {products.slice(0, 4).map((p, i) => (
              <button
                key={p.id}
                className={`filter-pill ${productIndex === i ? 'filter-pill--active' : ''}`}
                onClick={() => switchProduct(i)}
              >
                {p.name.replace('Temmo ', '')}
              </button>
            ))}
          </div>

          <h3 className="customizer__name" style={{ marginTop: 32 }}>{product.name}</h3>
          <p className="customizer__desc">{product.description}</p>

          <div className="customizer__label">Dial color</div>
          <div className="customizer__dial-swatch">
            {product.dialColors.map((d, i) => (
              <button
                key={d.name}
                className={`dial-swatch ${dialIndex === i ? 'dial-swatch--active' : ''}`}
                style={{ background: d.value }}
                onClick={() => setDialIndex(i)}
                aria-label={d.name}
              />
            ))}
          </div>
          <span style={{ fontSize: 12, color: 'var(--text-dim)', display: 'block', marginTop: 8 }}>{dial.name}</span>

          <div className="customizer__label">Strap material</div>
          <div className="customizer__strap-options">
            {product.strapOptions.map(s => (
              <button
                key={s}
                className={`strap-option ${strap === s ? 'strap-option--active' : ''}`}
                onClick={() => setStrap(s)}
              >
                {strapLabels[s]}
              </button>
            ))}
          </div>

          <div className="customizer__price">${product.price.toLocaleString()}</div>
          <button
            className="btn btn--gold btn--lg"
            onClick={() => addItem(product)}
          >
            <ShoppingBag size={16} /> Add to bag
          </button>
        </div>
      </div>
    </section>
  );
}
