import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import SectionTitle from './SectionTitle';
import { useMultiReveal } from '../hooks/useScrollReveal';

const experiences = [

  {
    role: 'No Work Experience',
    company: '',
    location: '',
    period: '',
    description:
      '',
    tech: [],
    current: true,
  },
];

export default function Experience() {
  const containerRef = useMultiReveal();

  return (
    <section id="experience" className="section-padding relative">
      <div className="orb orb-blue w-[400px] h-[400px] bottom-20 -left-20" />

      <div className="max-w-4xl mx-auto px-6" ref={containerRef}>
        <SectionTitle
          title="Experience"
          subtitle="Internships and work experience"
        />

        <div className="relative pl-12">
          <div className="timeline-line" />

          {experiences.map((exp, i) => (
            <div key={i} className="reveal relative pb-12 last:pb-0">
              <div
                className="timeline-dot"
                style={{
                  top: '6px',
                  background: exp.current
                    ? '#00ff88'
                    : '#00d4ff',
                  boxShadow: exp.current
                    ? '0 0 16px rgba(0,255,136,0.5)'
                    : '0 0 16px rgba(0,212,255,0.5)',
                }}
              />

              <div className="glass-card p-6">
                <div className="flex items-start gap-4 mb-3">
                  <div className="hex-icon bg-gradient-to-br from-[#7b61ff] to-[#00d4ff] text-white text-lg shrink-0 mt-1">
                    <FaBriefcase />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      {exp.role}
                      {exp.current && (
                        <span className="px-2 py-0.5 text-xs rounded-full bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
                          Current
                        </span>
                      )}
                    </h3>
                    <p className="text-[#00d4ff] font-medium">{exp.company}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-3 ml-[72px]">
                  <span className="flex items-center gap-1.5">
                    {/* <FaCalendarAlt className="text-[#7b61ff]" /> {exp.period} */}
                  </span>
                  <span className="flex items-center gap-1.5">
                    {/* <FaMapMarkerAlt className="text-[#00ff88]" /> {exp.location} */}
                  </span>
                </div> 

                <p className="text-gray-400 text-sm leading-relaxed mb-4 ml-[72px]">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2 ml-[72px]">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-[#7b61ff]/10 text-[#7b61ff] border border-[#7b61ff]/20"
                    >
                      {t}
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
