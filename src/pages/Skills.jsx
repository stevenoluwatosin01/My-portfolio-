import { useState, useMemo } from 'react';
import { motion, LayoutGroup } from 'framer-motion';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import SkillCard from '../components/SkillCard/SkillCard';
import SEO from '../components/SEO/SEO';
import { skills, skillCategories } from '../data/skills';
import './Skills.css';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = useMemo(
    () => (activeCategory === 'All' ? skills : skills.filter((s) => s.category === activeCategory)),
    [activeCategory]
  );

  return (
    <>
      <SEO title="Skills" description="A breakdown of Aarav Mehta's technical skills across frontend, backend, tools, and design." />

      <section className="section skills-page">
        <div className="container">
          <SectionHeading
            eyebrow="Capabilities"
            title="Skills & Expertise"
            description="Technologies and disciplines I rely on daily to design, build, and ship polished web products."
          />

          <div className="skills-filter" role="tablist" aria-label="Skill categories">
            {skillCategories.map((category) => (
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
            <motion.div layout className="skills-grid">
              {filteredSkills.map((skill, i) => (
                <SkillCard key={skill.id} skill={skill} index={i} />
              ))}
            </motion.div>
          </LayoutGroup>
        </div>
      </section>
    </>
  );
}
