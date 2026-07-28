import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import WatchClock from './WatchClock';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const clockScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const clockY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section className="hero" ref={ref}>
      <motion.div className="hero__bg-video" style={{ scale }}>
        <img
          src="https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Macro watch movement"
          loading="eager"
        />
      </motion.div>
      <div className="hero__overlay" />

      <motion.div className="hero__content" style={{ y: textY, opacity }}>
        <motion.span
          className="hero__eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="hero__eyebrow-dot" />
          Premium Horology · Est. 2024
        </motion.span>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          Precision Engineered
          <span className="hero__title-accent">in Motion</span>
        </motion.h1>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          Automatic and chronograph timepieces for collectors who understand that
          true luxury is measured in beats per hour. 28,800 vibrations. Zero compromise.
        </motion.p>

        <motion.div
          className="hero__cta-group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
        >
          <a href="#shop" className="btn btn--gold">Explore the Collection</a>
          <a href="#customize" className="btn btn--ghost">Customize Yours</a>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__floating-clock"
        style={{ y: clockY, scale: clockScale, opacity }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <WatchClock size={420} dialColor="#0a0f1a" accentColor="#c9a96e" />
      </motion.div>

      <motion.div
        className="hero__scroll-hint"
        style={{ opacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <ArrowDown size={18} className="hero__scroll-arrow" />
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
}
