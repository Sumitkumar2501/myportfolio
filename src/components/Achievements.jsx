import { FaTrophy, FaMedal, FaStar, FaAward } from 'react-icons/fa';
import SectionTitle from './SectionTitle';
import { useMultiReveal } from '../hooks/useScrollReveal';

const achievements = [
  {
    icon: <FaTrophy />,
    title: 'Competitive Programming',
    description: 'Solved 150+ problems across platforms like LeetCode and GeeksforGeeks.',
    color: 'from-[#FFD700] to-[#FFA500]',
  },
  {
    icon: <FaMedal />,
    title: 'Hackathon Participant',
    description: 'Participated in hackathon and built innovative solutions under time constraints.',
    color: 'from-[#00d4ff] to-[#7b61ff]',
  },
  {
    icon: <FaStar />,
    title: 'Academic Excellence',
    description: 'Maintained good academic performance throughout the B.Tech program at LPU.',
    color: 'from-[#00ff88] to-[#00d4ff]',
  },

];

export default function Achievements() {
  const containerRef = useMultiReveal();

  return (
    <section id="achievements" className="section-padding relative">
      <div className="orb orb-purple w-[350px] h-[350px] top-0 -right-24" />

      <div className="max-w-7xl mx-auto px-6" ref={containerRef}>
        <SectionTitle
          title="Achievements"
          subtitle="Milestones and accomplishments"
        />

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {achievements.map((item) => (
            <div
              key={item.title}
              className="reveal glass-card p-6 flex gap-4 items-start group"
            >
              <div className={`hex-icon bg-gradient-to-br ${item.color} text-white text-xl shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>
              <div>
                <h3 className="text-white font-bold mb-1">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
