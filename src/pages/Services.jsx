import SectionHeading from '../components/SectionHeading/SectionHeading';
import ServiceCard from '../components/ServiceCard/ServiceCard';
import Button from '../components/Button/Button';
import SEO from '../components/SEO/SEO';
import { services } from '../data/services';
import { TbArrowRight } from 'react-icons/tb';
import './Services.css';

export default function Services() {
  return (
    <>
      <SEO title="Services" description="Frontend development, UI/UX design, and website maintenance services offered by Aarav Mehta." />

      <section className="section services-page">
        <div className="container">
          <SectionHeading
            eyebrow="What I Offer"
            title="Services"
            description="From first wireframe to production deployment, here's how I can help your product move forward."
          />

          <div className="services-grid">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>

          <div className="services-cta glass" data-aos="fade-up">
            <div>
              <h3>Not sure what you need?</h3>
              <p>Tell me about your project and I&apos;ll help you figure out the right approach.</p>
            </div>
            <Button to="/contact" icon={TbArrowRight}>
              Get in Touch
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
