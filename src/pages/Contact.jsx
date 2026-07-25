import { useState } from 'react';
import { motion } from 'framer-motion';
import { TbMail, TbPhone, TbMapPin, TbSend, TbCircleCheck } from 'react-icons/tb';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import SocialIcons from '../components/SocialIcons/SocialIcons';
import SEO from '../components/SEO/SEO';
import { personalInfo } from '../data/stats';
import './Contact.css';

const initialForm = { name: '', email: '', subject: '', message: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) {
    errors.email = 'Please enter your email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim()) errors.subject = 'Please add a subject.';
  if (!values.message.trim()) {
    errors.message = 'Please write a short message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setValues(initialForm);
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const contactInfo = [
    { icon: TbMail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: TbPhone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, '')}` },
    { icon: TbMapPin, label: 'Location', value: personalInfo.location },
  ];

  return (
    <>
      <SEO title="Contact" description="Get in touch with Aarav Mehta to discuss your next web project." />

      <section className="section contact-page">
        <div className="container">
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's Build Something Great"
            description="Have a project, a question, or just want to say hi? Fill out the form below or reach out directly."
          />

          <div className="contact-grid">
            <motion.div
              className="contact-info"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href || undefined} className="contact-info__item">
                  <span className="contact-info__icon">
                    <Icon />
                  </span>
                  <div>
                    <span className="contact-info__label">{label}</span>
                    <span className="contact-info__value">{value}</span>
                  </div>
                </a>
              ))}

              <div className="contact-info__socials">
                <span className="contact-info__label">Find me on</span>
                <SocialIcons />
              </div>

              <div className="contact-map" role="img" aria-label="Map placeholder showing general location">
                <iframe
                  title="Location map"
                  src="https://maps.google.com/maps?q=Bengaluru%2C%20India&t=&z=11&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>

            <motion.form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && <span className="contact-form__error">{errors.name}</span>}
                </div>
                <div className="contact-form__field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <span className="contact-form__error">{errors.email}</span>}
                </div>
              </div>

              <div className="contact-form__field">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry"
                  aria-invalid={!!errors.subject}
                />
                {errors.subject && <span className="contact-form__error">{errors.subject}</span>}
              </div>

              <div className="contact-form__field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Tell me a bit about your project..."
                  aria-invalid={!!errors.message}
                />
                {errors.message && <span className="contact-form__error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn--primary btn--md contact-form__submit">
                <span>Send Message</span>
                <TbSend className="btn__icon" />
              </button>

              {submitted && (
                <motion.div
                  className="contact-form__success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <TbCircleCheck /> Thanks! Your message has been sent — I&apos;ll reply soon.
                </motion.div>
              )}
            </motion.form>
          </div>
        </div>
      </section>
    </>
  );
}
