import SectionHeading from '../components/SectionHeading/SectionHeading';
import TestimonialSlider from '../components/TestimonialSlider/TestimonialSlider';
import SEO from '../components/SEO/SEO';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <>
      <SEO title="Testimonials" description="What clients and collaborators say about working with Aarav Mehta." />

      <section className="section testimonials-page">
        <div className="container">
          <SectionHeading
            eyebrow="Kind Words"
            title="Client Testimonials"
            description="A few notes from clients and teammates I've had the pleasure of working with."
          />
          <TestimonialSlider />
        </div>
      </section>
    </>
  );
}
