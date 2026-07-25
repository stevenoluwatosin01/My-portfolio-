import { useState } from 'react';
import { motion } from 'framer-motion';
import './SkillCard.css';

export default function SkillCard({ skill, index = 0 }) {
  const { name, level, icon: Icon, color } = skill;
  const [inView, setInView] = useState(false);

  return (
    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      onViewportEnter={() => setInView(true)}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
      whileHover={{ y: -6 }}
    >
      <div className="skill-card__top">
        <span className="skill-card__icon" style={{ color }}>
          <Icon />
        </span>
        <h3 className="skill-card__name">{name}</h3>
        <span className="skill-card__level">{level}%</span>
      </div>
      <div className="skill-card__bar">
        <motion.span
          className="skill-card__bar-fill"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: inView ? `${level}%` : 0 }}
          transition={{ duration: 1.1, ease: 'easeOut', delay: 0.15 }}
        />
      </div>
    </motion.div>
  );
}
