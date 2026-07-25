import { socials } from '../../data/socials';
import './SocialIcons.css';

export default function SocialIcons({ variant = 'default', className = '' }) {
  return (
    <ul className={`social-icons social-icons--${variant} ${className}`.trim()}>
      {socials.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="social-icons__link">
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
