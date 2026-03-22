import { FaExternalLinkAlt, FaCode, FaFire, FaTrophy, FaCheckCircle } from 'react-icons/fa';
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si';
import SectionTitle from './SectionTitle';
import { useMultiReveal } from '../hooks/useScrollReveal';

const profiles = [
  {
    name: 'LeetCode',
    icon: <SiLeetcode />,
    url: 'https://leetcode.com/u/sumit_25k/', // UPDATE with your LeetCode username
    color: 'from-[#FFA116] to-[#FF6B00]',
    glowColor: 'rgba(255, 161, 22, 0.15)',
    borderHover: 'rgba(255, 161, 22, 0.3)',
    stats: [
   
    ],
    description: 'Practicing DSA with focus on Arrays, Trees, Graphs, and Dynamic Programming.',
  },
  {
    name: 'GeeksforGeeks',
    icon: <SiGeeksforgeeks />,
    url: 'https://www.geeksforgeeks.org/profile/sumit2s3ti', // UPDATE with your GFG username
    color: 'from-[#2F8D46] to-[#00C853]',
    glowColor: 'rgba(47, 141, 70, 0.15)',
    borderHover: 'rgba(47, 141, 70, 0.3)',
    stats: [

    ],
    description: 'Strengthening fundamentals with Data Structures, Algorithms & competitive coding.',
  },
];

export default function CodingProfiles() {
  const containerRef = useMultiReveal();

  return (
    <section id="coding" className="section-padding relative">
      <div className="orb orb-green w-[350px] h-[350px] bottom-10 -left-28" />
      <div className="orb orb-blue w-[300px] h-[300px] top-0 right-0" />

      <div className="max-w-5xl mx-auto px-6" ref={containerRef}>
        <SectionTitle
          title="Coding Profiles"
          subtitle="My competitive programming & problem-solving journey"
        />

        <div className="grid md:grid-cols-2 gap-8">
          {profiles.map((profile) => (
            <div
              key={profile.name}
              className="reveal glass-card p-8 group relative overflow-hidden"
              style={{
                '--glow': profile.glowColor,
                '--border-hover': profile.borderHover,
              }}
            >
              {/* Gradient accent top bar */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${profile.color} opacity-60 group-hover:opacity-100 transition-opacity`}
              />

              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${profile.color} flex items-center justify-center text-white text-2xl group-hover:scale-110 transition-transform duration-300`}
                  >
                    {profile.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{profile.name}</h3>
                    <p className="text-gray-400 text-sm">{profile.description}</p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {profile.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-white/10 transition-colors"
                  >
                    <div className={`text-lg font-bold bg-gradient-to-r ${profile.color} bg-clip-text`} style={{ WebkitTextFillColor: 'transparent' }}>
                      {stat.value}
                    </div>
                    <div className="text-gray-500 text-xs mt-1 flex items-center justify-center gap-1">
                      <span className="text-[10px]">{stat.icon}</span>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Visit Link */}
              <a
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`glow-btn w-full justify-center bg-gradient-to-r ${profile.color}`}
              >
                Visit Profile <FaExternalLinkAlt className="text-sm" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
