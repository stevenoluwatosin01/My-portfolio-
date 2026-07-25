import { TbBriefcase, TbSchool, TbCertificate, TbDownload } from 'react-icons/tb';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import Timeline from '../components/Timeline/Timeline';
import Button from '../components/Button/Button';
import SEO from '../components/SEO/SEO';
import { experience, education, certifications } from '../data/resume';
import './Resume.css';

export default function Resume() {
  return (
    <>
      <SEO title="Resume" description="Aarav Mehta's professional experience, education, and certifications." />

      <section className="section resume-page">
        <div className="container">
          <SectionHeading
            eyebrow="My Journey"
            title="Resume"
            description="A timeline of where I've worked, what I've studied, and the certifications along the way."
          />

          <div className="resume-download" data-aos="fade-up">
            <Button href="/resume.pdf" icon={TbDownload}>
              Download Full CV (PDF)
            </Button>
          </div>

          <div className="resume-grid">
            <div>
              <h3 className="resume-grid__heading">
                <TbBriefcase /> Experience
              </h3>
              <Timeline items={experience} icon={TbBriefcase} />
            </div>

            <div>
              <h3 className="resume-grid__heading">
                <TbSchool /> Education
              </h3>
              <Timeline items={education} icon={TbSchool} />

              <h3 className="resume-grid__heading resume-grid__heading--spaced">
                <TbCertificate /> Certifications
              </h3>
              <ul className="resume-certs">
                {certifications.map((cert) => (
                  <li key={cert.id} className="resume-certs__item">
                    <span className="resume-certs__icon">
                      <TbCertificate />
                    </span>
                    <div>
                      <h4>{cert.title}</h4>
                      <span>
                        {cert.issuer} · {cert.year}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
