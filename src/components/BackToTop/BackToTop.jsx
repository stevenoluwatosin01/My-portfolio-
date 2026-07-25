import { AnimatePresence, motion } from 'framer-motion';
import { TbArrowUp } from 'react-icons/tb';
import useScrolled from '../../hooks/useScrolled';
import './BackToTop.css';

export default function BackToTop() {
  const visible = useScrolled(500);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.25 }}
        >
          <TbArrowUp />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
