import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import './ProjectCard.css';

export default function ProjectCard({ project, index = 0 }) {
  const { title, description, image, tags, liveUrl, githubUrl } = project;

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
      layout
    >
      <div className="project-card__media">
        <img src={image} alt={title} loading="lazy" />
        <div className="project-card__overlay">
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${title}`}>
            <FiExternalLink />
          </a>
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`Source code of ${title}`}>
            <FiGithub />
          </a>
        </div>
      </div>
      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__desc">{description}</p>
        <ul className="project-card__tags">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
