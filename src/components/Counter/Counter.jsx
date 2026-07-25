import { useState } from 'react';
import { motion } from 'framer-motion';
import useCountUp from '../../hooks/useCountUp';
import './Counter.css';

export default function Counter({ value, suffix = '', label }) {
  const [inView, setInView] = useState(false);
  const count = useCountUp(value, { start: inView });

  return (
    <motion.div
      className="counter"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      onViewportEnter={() => setInView(true)}
      transition={{ duration: 0.5 }}
    >
      <span className="counter__value">
        {count}
        {suffix}
      </span>
      <span className="counter__label">{label}</span>
    </motion.div>
  );
}
