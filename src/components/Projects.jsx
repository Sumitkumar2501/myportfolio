import { useRef, useCallback } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import SectionTitle from './SectionTitle';
import { useMultiReveal } from '../hooks/useScrollReveal';

const projects = [
    {
    title: 'Digital Classroom',
    description:
      'A full-featured online store built with the HTML, Tailwind CSS and Javascript including Asking doubt, Interaction with taechers and peers, and Live Classes feature.',
    tech: ['HTML', 'Tailwind CSS','javascript'],
    github: 'https://github.com/Sumitkumar2501/project_INT219',
    live: '#',
    accent: 'from-[#00d4ff] to-[#7b61ff]',
  },
  {
    title: 'Digital Marketing Chatbot',
    description:
      'Implemented supervised machine learning algorithms to develop a versatile chatbot capable of generating accurate, context-aware responses for customer support, information retrieval, and language translation.',
    tech: ['Python', 'ML libraries(scikit-learn)'],
    github: 'https://github.com/Sumitkumar2501/ai_chatbot',
    live: '#',
    accent: 'from-[#00ff88] to-[#00d4ff]',
  },
  {
    title: 'Portfolio Website',
    description:
      'A modern, responsive portfolio website with smooth animations, glassmorphism design, and particle effects.',
    tech: ['React', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/SumitKumar2501/myportfolio',
    live: '#',
    accent: 'from-[#ff6b6b] to-[#ee5a24]',
  }
];

function ProjectCard({ title, description, tech, github, live, accent }) {
  const cardRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (card) card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="tilt-card glass-card p-6 group cursor-default"
      style={{ transition: 'transform 0.15s ease, box-shadow 0.4s ease, border-color 0.4s ease' }}
    >
      {/* Accent top bar */}
      <div className={`h-1 w-16 rounded-full bg-gradient-to-r ${accent} mb-5 group-hover:w-full transition-all duration-500`} />

      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-5">{description}</p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {tech.map((t) => (
          <span
            key={t}
            className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-[#00d4ff] border border-white/5"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-4">
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-gray-300 hover:text-[#00d4ff] transition-colors"
        >
          <FaGithub /> Code
        </a>
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-gray-300 hover:text-[#00ff88] transition-colors"
        >
          <FaExternalLinkAlt /> Live Demo
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const containerRef = useMultiReveal();

  return (
    <section id="projects" className="section-padding relative">
      <div className="orb orb-purple w-[400px] h-[400px] top-1/2 -left-32" />

      <div className="max-w-7xl mx-auto px-6" ref={containerRef}>
        <SectionTitle
          title="Projects"
          subtitle="Things I've built — with links to code and demos"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.title} className="reveal">
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
