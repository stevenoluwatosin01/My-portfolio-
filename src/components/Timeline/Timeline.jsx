import { motion } from 'framer-motion';
import './Timeline.css';

export default function Timeline({ items, icon: Icon }) {
  return (
    <ol className="timeline">
      {items.map((item, index) => (
        <motion.li
          key={item.id}
          className="timeline__item"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <span className="timeline__dot">{Icon && <Icon />}</span>
          <div className="timeline__content">
            <span className="timeline__period">{item.period}</span>
            <h3 className="timeline__title">{item.role || item.degree || item.title}</h3>
            <span className="timeline__org">{item.company || item.school || item.issuer}</span>
            {item.description && <p className="timeline__desc">{item.description}</p>}
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
