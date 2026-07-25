import { Link } from 'react-router-dom';
import { navLinks } from '../../data/navLinks';
import SocialIcons from '../SocialIcons/SocialIcons';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-mark">AM</span>
              <span>Aarav Mehta</span>
            </Link>
            <p className="footer__tagline">
              Crafting fast, elegant, and accessible web experiences — one component at a time.
            </p>
            <SocialIcons />
          </div>

          <div className="footer__links">
            <h4>Navigate</h4>
            <ul>
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__contact">
            <h4>Get in touch</h4>
            <p>hello.aaravmehta@gmail.com</p>
            <p>+91 98765 43210</p>
            <p>Bengaluru, India</p>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} Aarav Mehta. All rights reserved.</span>
          <span>Designed &amp; built with React</span>
        </div>
      </div>
    </footer>
  );
}
