import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import SectionTitle from './SectionTitle';
import { useMultiReveal } from '../hooks/useScrollReveal';

const educationData = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    school: 'Lovely Professional University',
    location: 'Punjab, India',
    year: '2023 – present',
    current: true,
    description:
      'Pursuing a Bachelor of Technology in CSE with focus on full stack development, data structures, algorithms, and software engineering principles.',
    highlights: ['MERN Stack Development', 'Data Structures & Algorithms', 'Object-Oriented Programming', 'Database Management', 'Computer Fundamentals'],
  },
  {
    degree: 'Intermediate',
    school: 'Woodbine Modern School',
    location: 'Darbhanga, Bihar',
    year: '2021 – 2022',
    description:
      'Completed senior secondary education with a focus on science stream, building strong fundamentals in mathematics and analytical thinking.',
    highlights: ['Physics', 'Chemistry', 'Mathematics', 'English'],
  },
  {
    degree: 'Matriculation',
    school: 'Delhi Public School',
    location: 'Darbhanga, Bihar',
    year: '2019 – 2020',
    description:
      'Completed secondary education with emphasis on foundational subjects and academic discipline.',
    highlights: ['Mathematics', 'Science', 'Social Science', 'English', 'Sanskrit'],
  }
];

export default function Education() {
  const containerRef = useMultiReveal();

  return (
    <section id="education" className="section-padding relative">
      <div className="orb orb-blue w-[350px] h-[350px] top-20 -right-16" />

      <div className="max-w-4xl mx-auto px-6" ref={containerRef}>
        <SectionTitle
          title="Education"
          subtitle="My academic journey"
        />

        <div className="relative pl-12">
          {/* Timeline line */}
          <div className="timeline-line" />

          {educationData.map((edu, i) => (
            <div key={i} className="reveal relative pb-12 last:pb-0">
              {/* Timeline dot */}
              <div
                className="timeline-dot"
                style={{
                  top: '6px',
                  ...(edu.current && {
                    background: '#00ff88',
                    boxShadow: '0 0 16px rgba(0, 255, 136, 0.5)',
                    animation: 'glow-pulse-green 2s ease-in-out infinite',
                  }),
                }}
              />

              <div className="glass-card p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="hex-icon bg-gradient-to-br from-[#00d4ff] to-[#7b61ff] text-white text-lg shrink-0 mt-1">
                    <FaGraduationCap />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                    <p className="text-[#00d4ff] font-medium">{edu.school}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4 ml-[72px]">
                  <span className="flex items-center gap-1.5">
                    <FaCalendarAlt className="text-[#7b61ff]" /> {edu.year}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FaMapMarkerAlt className="text-[#00ff88]" /> {edu.location}
                  </span>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-4 ml-[72px]">
                  {edu.description}
                </p>

                <div className="flex flex-wrap gap-2 ml-[72px]">
                  {edu.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-[#00d4ff]/10 text-[#00d4ff] border border-[#00d4ff]/20"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
