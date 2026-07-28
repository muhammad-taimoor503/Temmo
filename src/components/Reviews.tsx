import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { reviews } from '../data/products';

export default function Reviews() {
  return (
    <section className="reviews">
      <div className="reviews__inner">
        <motion.span
          className="section-eyebrow section-eyebrow--center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Collector Reviews
        </motion.span>
        <motion.h2
          className="section-title section-title--center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Worn by those who know
        </motion.h2>

        <div className="reviews__grid">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              className="review-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.12 }}
            >
              <Quote className="review-card__quote-icon" size={32} />
              <div className="review-card__stars">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="review-card__text">"{review.text}"</p>
              <div className="review-card__author">
                <img src={review.avatar} alt={review.author} />
                <div>
                  <span className="review-card__name">{review.author}</span>
                  <span className="review-card__meta">{review.product} · {review.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
