import { useState, useMemo } from 'react';
import { motion, LayoutGroup, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import ProjectCard from '../components/ProjectCard/ProjectCard';
import SEO from '../components/SEO/SEO';
import { projects, projectCategories } from '../data/projects';
import './Projects.css';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(
    () => (activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory)),
    [activeCategory]
  );

  return (
    <>
      <SEO title="Projects" description="A selection of web app, UI/UX, and landing page projects by Aarav Mehta." />

      <section className="section projects-page">
        <div className="container">
          <SectionHeading
            eyebrow="Portfolio"
            title="Recent Projects"
            description="Case studies and builds spanning dashboards, storefronts, and full UI/UX explorations."
          />

          <div className="skills-filter" role="tablist" aria-label="Project categories">
            {projectCategories.map((category) => (
              <button
                key={category}
                role="tab"
                aria-selected={activeCategory === category}
                className={`skills-filter__btn ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <LayoutGroup>
            <motion.div layout className="projects-grid">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, i) => (
                  <ProjectCard key={project.id} project={project} index={i} />
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>
        </div>
      </section>
    </>
  );
}
