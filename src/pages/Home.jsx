import { motion } from 'framer-motion';
import { TbArrowRight, TbDownload, TbCircleFilled } from 'react-icons/tb';
import { FaReact, FaJs, FaGitAlt } from 'react-icons/fa';
import { SiVite } from 'react-icons/si';
import Button from '../components/Button/Button';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import TypingText from '../components/TypingText/TypingText';
import Counter from '../components/Counter/Counter';
import SkillCard from '../components/SkillCard/SkillCard';
import ProjectCard from '../components/ProjectCard/ProjectCard';
import SEO from '../components/SEO/SEO';
import { stats, personalInfo } from '../data/stats';
import { skills } from '../data/skills';
import { projects } from '../data/projects';
import './Home.css';

export default function Home() {
  const featuredSkills = skills.slice(0, 6);
  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      <SEO
        title="Home"
        description="Aarav Mehta is a frontend developer and UI/UX designer building fast, elegant React experiences."
      />

      {/* HERO */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <span className="hero__blob hero__blob--1" />
          <span className="hero__blob hero__blob--2" />
          <span className="hero__grid" />
        </div>

        <div className="container hero__inner">
          <motion.div
            className="hero__content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="hero__available">
              <TbCircleFilled /> {personalInfo.availability}
            </span>

            <h1 className="hero__title">
              Hi, I&apos;m <span className="gradient-text">{personalInfo.name}</span>
              <br />
              <TypingText words={['Frontend Developer', 'UI/UX Designer', 'React Specialist', 'Problem Solver']} />
            </h1>

            <p className="hero__desc">
              I design and build fast, accessible, and visually refined web experiences —
              turning complex product ideas into interfaces people enjoy using.
            </p>

            <div className="hero__actions">
              <Button to="/projects" icon={TbArrowRight}>
                View My Work
              </Button>
              <Button href="/resume.pdf" variant="outline" icon={TbDownload}>
                Download CV
              </Button>
            </div>
          </motion.div>

          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero__card glass">
              <div className="hero__card-header">
                <span className="hero__dot" style={{ background: '#f87171' }} />
                <span className="hero__dot" style={{ background: '#fbbf24' }} />
                <span className="hero__dot" style={{ background: '#34d399' }} />
                <span className="hero__card-filename">portfolio.jsx</span>
              </div>
              <pre className="hero__code">
                <code>
{`const dev = {
  name: "Aarav Mehta",
  role: "Frontend Dev",
  stack: ["React", "Vite"],
  focus: "clean UI/UX",
  status: "building..."
};`}
                </code>
              </pre>
            </div>

            <motion.span
              className="hero__float hero__float--1"
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <FaReact />
            </motion.span>
            <motion.span
              className="hero__float hero__float--2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            >
              <SiVite />
            </motion.span>
            <motion.span
              className="hero__float hero__float--3"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            >
              <FaJs />
            </motion.span>
            <motion.span
              className="hero__float hero__float--4"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
            >
              <FaGitAlt />
            </motion.span>
          </motion.div>
        </div>

        <div className="hero__scroll" aria-hidden="true">
          <span />
        </div>
      </section>

      {/* STATS */}
      <section className="stats section">
        <div className="container stats__grid">
          {stats.map((stat) => (
            <Counter key={stat.id} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </section>

      {/* SKILLS PREVIEW */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What I Work With"
            title="Core Skills & Tools"
            description="A snapshot of the languages, frameworks, and tools I use to build production-ready interfaces."
          />
          <div className="home-skills-grid">
            {featuredSkills.map((skill, i) => (
              <SkillCard key={skill.id} skill={skill} index={i} />
            ))}
          </div>
          <div className="home-skills-cta">
            <Button to="/skills" variant="outline" icon={TbArrowRight}>
              See All Skills
            </Button>
          </div>
        </div>
      </section>

      {/* PROJECTS PREVIEW */}
      <section className="section" style={{ background: 'var(--surface-alt)' }}>
        <div className="container">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            description="A few recent projects that highlight my range across dashboards, storefronts, and marketing sites."
          />
          <div className="home-projects-grid">
            {featuredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
          <div className="home-skills-cta">
            <Button to="/projects" variant="outline" icon={TbArrowRight}>
              View All Projects
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-band">
        <div className="container cta-band__inner" data-aos="fade-up">
          <h2>Have a project in mind?</h2>
          <p>Let&apos;s talk about how I can help bring your idea to life.</p>
          <Button to="/contact" variant="accent" icon={TbArrowRight}>
            Start a Conversation
          </Button>
        </div>
      </section>
    </>
  );
}
