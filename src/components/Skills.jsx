import { useEffect, useRef } from 'react';
import {
  SiC, SiJavascript, SiPython, SiHtml5, 
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiGit, SiGithub,
  SiVsco,
  SiVscodium,
  SiXampp,
  SiPostman,
} from 'react-icons/si';
import { 
  FaCss3Alt, FaJava, FaBrain, FaLightbulb, FaCubes, FaCode 
} from 'react-icons/fa';
import SectionTitle from './SectionTitle';
import { useMultiReveal } from '../hooks/useScrollReveal';

const categories = [
  {
    title: 'Programming Languages',
    color: 'from-[#00d4ff] to-[#0099cc]',
    skills: [
      { name: 'C++', icon: <FaCode />, level: 100 }, // Swapped to FaCode for stability
      { name: 'C', icon: <SiC />, level: 100 },
      { name: 'Java', icon: <FaJava />, level: 100 },
      { name: 'Python', icon: <SiPython />, level: 100 },
    ],
  },
  {
    title: 'Web Development',
    color: 'from-[#7b61ff] to-[#5a3fd6]',
    skills: [
      { name: 'HTML5', icon: <SiHtml5 />, level: 100 },
      { name: 'CSS3', icon: <FaCss3Alt />, level: 100 }, // Swapped to FaCss3Alt
      { name: 'JavaScript', icon: <SiJavascript />, level: 100 },
      { name: 'React', icon: <SiReact />, level: 100 },
      { name: 'Node.js', icon: <SiNodedotjs />, level: 100 },
      { name: 'Express.js', icon: <SiExpress />, level: 100 },
      { name: 'MongoDB', icon: <SiMongodb />, level: 100 },
    ],
  },
  {
    title: 'Concepts',
    color: 'from-[#00ff88] to-[#00cc6a]',
    skills: [
      { name: 'DSA', icon: <FaCubes />, level: 100 },
      { name: 'Problem Solving', icon: <FaBrain />, level: 100 },
      { name: 'OOP', icon: <FaLightbulb />, level: 100 },
    ],
  },
  {
    title: 'Tools',
    color: 'from-[#ff6b6b] to-[#ee5a24]',
    skills: [
      { name: 'Git', icon: <SiGit />, level: 100 },
      { name: 'GitHub', icon: <SiGithub />, level: 100 },
      { name: 'VS code', icon: <SiVsco />, level: 100 },
      { name: 'XAMPP', icon: <SiXampp />, level: 100 },
      { name: 'Postman', icon: <SiPostman />, level: 100 }
    ],
  },
];

function SkillBar({ name, icon, level, color }) {
  const barRef = useRef(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('animate');
          observer.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex items-center gap-3 py-2">
      <div className={`hex-icon bg-gradient-to-br ${color} text-white text-base shrink-0`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-medium text-gray-200">{name}</span>
          <span className="text-xs text-gray-400">{level}%</span>
        </div>
        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
          <div
            ref={barRef}
            className={`skill-bar-fill h-full rounded-full bg-gradient-to-r ${color}`}
            style={{ '--skill-level': `${level}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const containerRef = useMultiReveal();

  return (
    <section id="skills" className="section-padding relative">
      <div className="orb orb-blue w-[400px] h-[400px] bottom-0 -left-24" />
      <div className="orb orb-green w-[300px] h-[300px] top-20 right-0" />

      <div className="max-w-7xl mx-auto px-6" ref={containerRef}>
        <SectionTitle
          title="Technical Skills"
          subtitle="Technologies and tools I work with"
        />

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map(({ title, color, skills }) => (
            <div key={title} className="reveal glass-card p-6">
              <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${color}`} />
                {title}
              </h3>
              <div className="space-y-3">
                {skills.map((skill) => (
                  <SkillBar key={skill.name} {...skill} color={color} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}