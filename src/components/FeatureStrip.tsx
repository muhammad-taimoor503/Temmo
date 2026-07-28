import { motion } from 'framer-motion';
import { Shield, Droplets, Gem, Award } from 'lucide-react';

const features = [
  { icon: Shield, label: 'In-house Calibers' },
  { icon: Gem, label: 'Sapphire Crystal' },
  { icon: Droplets, label: 'Up to 200m Water Resistance' },
  { icon: Award, label: '5-Year Warranty' },
];

export default function FeatureStrip() {
  return (
    <div className="feature-strip">
      {features.map((f, i) => (
        <motion.div
          key={f.label}
          className="feature-strip__item"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
        >
          <f.icon size={18} />
          {f.label}
        </motion.div>
      ))}
    </div>
  );
}
