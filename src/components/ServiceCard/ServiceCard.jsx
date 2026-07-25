import { motion } from 'framer-motion';
import './ServiceCard.css';

export default function ServiceCard({ service, index = 0 }) {
  const { icon: Icon, title, description } = service;

  return (
    <motion.div
      className="service-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: (index % 5) * 0.08 }}
      whileHover={{ y: -8 }}
    >
      <span className="service-card__num">{String(index + 1).padStart(2, '0')}</span>
      <span className="service-card__icon">
        <Icon />
      </span>
      <h3 className="service-card__title">{title}</h3>
      <p className="service-card__desc">{description}</p>
    </motion.div>
  );
}
