import { TbHome } from 'react-icons/tb';
import Button from '../components/Button/Button';
import SEO from '../components/SEO/SEO';
import './NotFound.css';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you're looking for doesn't exist." />
      <section className="not-found">
        <div className="container not-found__inner">
          <span className="not-found__code gradient-text">404</span>
          <h1>Page not found</h1>
          <p>The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
          <Button to="/" icon={TbHome}>
            Back to Home
          </Button>
        </div>
      </section>
    </>
  );
}
