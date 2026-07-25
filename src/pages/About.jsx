import { motion } from 'framer-motion';
import { TbMapPin, TbMail, TbPhone, TbCalendar } from 'react-icons/tb';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import Counter from '../components/Counter/Counter';
import Button from '../components/Button/Button';
import SEO from '../components/SEO/SEO';
import { personalInfo, stats } from '../data/stats';
import { education } from '../data/resume';
import './About.css';

const personalDetails = [
  { icon: TbCalendar, label: 'Experience', value: '6+ Years' },
  { icon: TbMapPin, label: 'Location', value: personalInfo.location },
  { icon: TbMail, label: 'Email', value: personalInfo.email },
  { icon: TbPhone, label: 'Phone', value: personalInfo.phone },
];

export default function About() {
  return (
    <>
      <SEO title="About" description="Learn more about Aarav Mehta's background, skills, and experience." />

      <section className="about-hero section">
        <div className="container about-hero__grid">
          <motion.div
            className="about-hero__image"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-hero__frame glass">
              <img
                src="https://images.unsplash.com/photo-1607346256330-dee7af15f7c5?auto=format&fit=crop&w=700&q=70"
                alt="Portrait of Aarav Mehta"
              />
            </div>
            <span className="about-hero__badge">6+ Yrs Experience</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="eyebrow">About Me</span>
            <h1 className="about-hero__title">
              Building interfaces that feel as good as they look
            </h1>
            {personalInfo.bio.map((para, i) => (
              <p key={i} className="about-hero__para">
                {para}
              </p>
            ))}

            <div className="about-hero__details">
              {personalDetails.map(({ icon: Icon, label, value }) => (
                <div key={label} className="about-hero__detail">
                  <span className="about-hero__detail-icon">
                    <Icon />
                  </span>
                  <div>
                    <span className="about-hero__detail-label">{label}</span>
                    <span className="about-hero__detail-value">{value}</span>
                  </div>
                </div>
              ))}
            </div>

            <Button to="/contact">Let&apos;s Work Together</Button>
          </motion.div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface-alt)' }}>
        <div className="container">
          <div className="about-stats">
            {stats.map((stat) => (
              <Counter key={stat.id} value={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Background" title="Education" align="left" />
          <div className="about-education">
            {education.map((item) => (
              <motion.div
                key={item.id}
                className="about-education__card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5 }}
              >
                <span className="about-education__period">{item.period}</span>
                <h3>{item.degree}</h3>
                <span className="about-education__school">{item.school}</span>
                <p>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
