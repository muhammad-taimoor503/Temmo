import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Wrench } from 'lucide-react';

const plans = [
  { id: 'essential', name: 'Essential', frequency: 'Annual servicing', interval: 'Every 2 years', price: 240, blurb: 'Regular maintenance to keep your Temmo running at chronometer precision.' },
  { id: 'prestige', name: 'Prestige', frequency: 'Premium servicing', interval: 'Annual', price: 480, blurb: 'Full movement service, gasket replacement, and water resistance testing.', featured: true },
  { id: 'collector', name: 'Collector', frequency: 'Concierge care', interval: 'On demand', price: 960, blurb: 'White-glove servicing, polish, and engraving. Pickup and delivery included.' },
];

export default function Subscription() {
  const [selected, setSelected] = useState('prestige');

  return (
    <section id="subscribe" className="subscribe">
      <div className="subscribe__inner">
        <motion.span
          className="section-eyebrow section-eyebrow--center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Temmo Care Club
        </motion.span>
        <motion.h2
          className="section-title section-title--center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          A watch for life needs care for life
        </motion.h2>
        <motion.p
          className="subscribe__lead"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Mechanical watches are living machines. Our Care Club keeps your Temmo
          regulated, sealed, and running flawlessly — for decades, not years.
        </motion.p>

        <div className="plans">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              className={`plan ${selected === plan.id ? 'plan--active' : ''} ${plan.featured ? 'plan--featured' : ''}`}
              onClick={() => setSelected(plan.id)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 + i * 0.1 }}
              whileHover={{ y: -6 }}
            >
              {plan.featured && <span className="plan__tag">Most Popular</span>}
              <div className="plan__header">
                <h3 className="plan__name">{plan.name}</h3>
                <span className="plan__freq">{plan.frequency}</span>
              </div>
              <div className="plan__price-row">
                <span className="plan__price">${plan.price}</span>
                <span className="plan__unit">/ year</span>
              </div>
              <p className="plan__blurb">{plan.blurb}</p>
              <div className="plan__includes">
                <span><Check size={14} /> {plan.interval}</span>
                <span><Check size={14} /> Regulated to ±2 sec/day</span>
                <span><Check size={14} /> Free shipping both ways</span>
              </div>
              <button
                className={`btn ${selected === plan.id ? 'btn--gold' : 'btn--outline'}`}
                onClick={(e) => { e.stopPropagation(); setSelected(plan.id); }}
              >
                {selected === plan.id ? 'Selected' : 'Choose plan'}
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="preferences"
          style={{ textAlign: 'center' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <h4 className="preferences__title" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 8 }}>
            <Wrench size={18} style={{ color: 'var(--gold)' }} /> Add engraving
          </h4>
          <p className="preferences__sub" style={{ color: 'var(--text-muted)', fontSize: 15, marginBottom: 24, fontWeight: 300 }}>
            Personalize your timepiece with a custom engraved caseback — up to 30 characters.
          </p>
          <button className="btn btn--gold btn--lg">
            Join Care Club — ${plans.find(p => p.id === selected)?.price}/yr
          </button>
        </motion.div>
      </div>
    </section>
  );
}
