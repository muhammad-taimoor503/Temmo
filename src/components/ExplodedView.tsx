import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const layers = [
  { label: 'Bezel', size: 380, color: '#c9a96e', opacity: 0.15, y: -180 },
  { label: 'Sapphire Crystal', size: 330, color: '#8b8e96', opacity: 0.08, y: -90 },
  { label: 'Dial', size: 280, color: '#c9a96e', opacity: 0.12, y: 0 },
  { label: 'Movement', size: 230, color: '#5a5d66', opacity: 0.18, y: 90 },
  { label: 'Rotor', size: 180, color: '#c9a96e', opacity: 0.2, y: 180 },
];

const specs = [
  { label: 'Caliber', value: 'TM-901' },
  { label: 'Power Reserve', value: '72 hrs' },
  { label: 'Frequency', value: '28,800 vph' },
  { label: 'Jewels', value: '28' },
];

export default function ExplodedView() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  return (
    <section className="exploded" ref={ref}>
      <div className="exploded__inner">
        <div className="exploded__header">
          <span className="section-eyebrow section-eyebrow--center">Mechanical Exploration</span>
          <h2 className="section-title section-title--center">Anatomy of precision</h2>
          <p className="section-subtitle section-subtitle--center">
            Scroll to explore the layers of a Temmo timepiece — from the milled bezel to the self-winding rotor at its heart.
          </p>
        </div>

        <div className="exploded__stage">
          {layers.map((layer, i) => {
            const t = i / (layers.length - 1);
            const y = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0, layer.y * (1 - Math.abs(t - 0.5) * 0.3), layer.y]);
            const opacity = useTransform(scrollYProgress, [0.1, 0.35, 0.65, 0.9], [0.2, 1, 1, 0.3]);
            const scale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.7, 1, 0.85]);
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={layer.label}
                className="exploded__layer"
                style={{ y, opacity, scale }}
              >
                <div
                  className="exploded__layer-ring"
                  style={{
                    width: layer.size,
                    height: layer.size,
                    border: `2px solid ${layer.color}`,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${layer.color}${Math.round(layer.opacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                  }}
                />
                <motion.span
                  className="exploded__layer-label"
                  style={{
                    [isLeft ? 'left' : 'right']: 'calc(50% + ' + (layer.size / 2 + 24) + 'px)',
                    top: '50%',
                    transform: 'translateY(-50%)',
                  } as React.CSSProperties}
                >
                  {layer.label}
                </motion.span>
              </motion.div>
            );
          })}
        </div>

        <div className="exploded__specs">
          {specs.map((spec) => (
            <div key={spec.label} className="exploded__spec">
              <div className="exploded__spec-label">{spec.label}</div>
              <div className="exploded__spec-value">{spec.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
