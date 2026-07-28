import { motion } from 'framer-motion';
import { Cog, Microscope, HandHeart } from 'lucide-react';

const pillars = [
  {
    icon: Cog,
    title: 'In-house movements',
    text: 'Every Temmo caliber is designed, assembled, and regulated in our atelier. The TM-901 runs at 28,800 vibrations per hour with a 72-hour power reserve — visible through a sapphire exhibition caseback.',
  },
  {
    icon: Microscope,
    title: 'Obsessive finishing',
    text: 'Côtes de Genève, perlage, and hand-beveled bridges. Each movement is decorated by a single watchmaker and signed with their initials — a mark of individual accountability in an age of mass production.',
  },
  {
    icon: HandHeart,
    title: 'Lifetime servicing',
    text: 'A Temmo is built to be passed down. Every timepiece includes a lifetime servicing guarantee and a 5-year warranty. We will keep your watch running for as long as it keeps running in you.',
  },
];

export default function BrandStory() {
  return (
    <section id="story" className="story">
      <div className="story__grid">
        <motion.div
          className="story__visual"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
        >
          <div className="story__visual-frame">
            <img
              src="https://images.pexels.com/photos/4498136/pexels-photo-4498136.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Watchmaker assembling a movement"
              loading="lazy"
            />
          </div>
          <motion.div
            className="story__stat"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, type: 'spring' }}
          >
            <span className="story__stat-num">28,800</span>
            <span className="story__stat-label">Vibrations per hour</span>
          </motion.div>
        </motion.div>

        <div className="story__content">
          <motion.span
            className="section-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Heritage
          </motion.span>
          <motion.h2
            className="section-title section-title--left"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Built by hand. Regulated by ear.
          </motion.h2>
          <motion.p
            className="story__lead"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Temmo was founded on a simple conviction: that a mechanical watch is not
            a product, but a conversation between engineer, watchmaker, and wearer.
            We build every movement in-house, finish every surface by hand, and
            regulate every escapement to chronometer-grade precision.
          </motion.p>

          <div className="story__pillars">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                className="pillar"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.12 }}
              >
                <div className="pillar__icon"><p.icon size={22} /></div>
                <div>
                  <h3 className="pillar__title">{p.title}</h3>
                  <p className="pillar__text">{p.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
