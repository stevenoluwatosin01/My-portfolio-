import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPhp,
  FaGitAlt,
  FaGithub,
} from 'react-icons/fa';
import { SiVite, SiMysql } from 'react-icons/si';
import { TbLayoutGrid, TbPalette } from 'react-icons/tb';

export const skillCategories = ['All', 'Frontend', 'Backend', 'Tools', 'Design'];

export const skills = [
  { id: 1, name: 'HTML5', level: 96, category: 'Frontend', icon: FaHtml5, color: '#f59e0b' },
  { id: 2, name: 'CSS3', level: 94, category: 'Frontend', icon: FaCss3Alt, color: '#2563eb' },
  { id: 3, name: 'JavaScript (ES6+)', level: 92, category: 'Frontend', icon: FaJs, color: '#f59e0b' },
  { id: 4, name: 'React', level: 95, category: 'Frontend', icon: FaReact, color: '#38bdf8' },
  { id: 5, name: 'Vite', level: 88, category: 'Tools', icon: SiVite, color: '#38bdf8' },
  { id: 6, name: 'PHP', level: 80, category: 'Backend', icon: FaPhp, color: '#2563eb' },
  { id: 7, name: 'MySQL', level: 82, category: 'Backend', icon: SiMysql, color: '#2563eb' },
  { id: 8, name: 'Git', level: 90, category: 'Tools', icon: FaGitAlt, color: '#f59e0b' },
  { id: 9, name: 'GitHub', level: 91, category: 'Tools', icon: FaGithub, color: '#0f172a' },
  { id: 10, name: 'Responsive Design', level: 93, category: 'Design', icon: TbLayoutGrid, color: '#38bdf8' },
  { id: 11, name: 'UI/UX Design', level: 89, category: 'Design', icon: TbPalette, color: '#f59e0b' },
];
