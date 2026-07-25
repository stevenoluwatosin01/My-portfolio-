import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { TbSun, TbMoon, TbMenu2, TbX } from 'react-icons/tb';
import { navLinks } from '../../data/navLinks';
import { useTheme } from '../../context/ThemeContext';
import useScrolled from '../../hooks/useScrolled';
import './Navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(30);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-mark">AM</span>
          <span className="navbar__logo-text">Aarav Mehta</span>
        </Link>

        <nav className="navbar__links" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}
              end={link.path === '/'}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <button className="navbar__theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.25 }}
                className="navbar__theme-icon"
              >
                {theme === 'light' ? <TbMoon /> : <TbSun />}
              </motion.span>
            </AnimatePresence>
          </button>

          <Link to="/contact" className="btn btn--primary btn--sm navbar__cta">
            Hire Me
          </Link>

          <button
            className="navbar__burger"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <TbX /> : <TbMenu2 />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="navbar__mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            aria-label="Mobile"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => `navbar__mobile-link ${isActive ? 'is-active' : ''}`}
                end={link.path === '/'}
              >
                {link.label}
              </NavLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
