import { FaBook, FaChalkboardTeacher, FaCode, FaLaptopCode, FaServer, FaSpeakap, FaTeamspeak, FaTools, FaUserGraduate } from 'react-icons/fa';
import SectionTitle from './SectionTitle';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function About() {
  const leftRef = useScrollReveal();
  const rightRef = useScrollReveal();

  const highlights = [
    { icon: <FaUserGraduate />, label: 'B.Tech CSE', sub: 'Lovely Professional University, Punjab' },
    { icon: <FaCode />, label: 'Problem Solver', sub: 'DSA & Competitive' },
    { icon: <FaLaptopCode />, label: 'Full Stack', sub: 'MERN Stack' },
    { icon: <FaServer />, label: 'Backend Dev', sub: 'Node.js & Express' },
    { icon: <FaBook />, label: 'Computer Fundamental', sub: 'DBMS, Computer Network & Operating System' },
    { icon: <FaTools />, label: 'Tools', sub: 'Git, Github, VS code, XAMPP & Postman' },
    { icon: <FaChalkboardTeacher />, label: 'Soft Skill', sub: 'Team Collaboration, Team Player, Adaptibility, Time management' }
  ];

  return (
    <section id="about" className="section-padding relative">
      <div className="orb orb-purple w-[350px] h-[350px] top-10 -right-20" />

      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="About Me" subtitle="Get to know who I am" />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Code Window */}
          <div ref={leftRef} className="reveal-left">
            <div className="glass-card p-1 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28ca42]" />
                <span className="ml-3 text-xs text-gray-500 font-mono">about_sumit.js</span>
              </div>
              <div className="p-5 font-mono text-sm leading-relaxed">
                <span className="text-[#7b61ff]">const</span>{' '}
                <span className="text-[#00d4ff]">sumit</span>{' '}
                <span className="text-white">= {'{'}</span>
                <br />
                <span className="text-gray-500 ml-4">name:</span>{' '}
                <span className="text-[#00ff88]">"Sumit Kumar"</span>,
                <br />
                <span className="text-gray-500 ml-4">role:</span>{' '}
                <span className="text-[#00ff88]">"Full Stack Developer"</span>,
                <br />
                <span className="text-gray-500 ml-4">university:</span>{' '}
                <span className="text-[#00ff88]">"Lovely Professional University, Punjab"</span>,
                <br />
                <span className="text-gray-500 ml-4">passions:</span>{' '}
                <span className="text-white">[</span>
                <br />
                <span className="text-[#00ff88] ml-8">"Web Development"</span>,
                <br />
                <span className="text-[#00ff88] ml-8">"Problem Solving"</span>,
                <br />
                <span className="text-[#00ff88] ml-8">"Building Products"</span>
                <br />
                <span className="text-white ml-4">]</span>,
                <br />
                <span className="text-gray-500 ml-4">goal:</span>{' '}
                <span className="text-[#00ff88]">"Build impactful software"</span>
                <br />
                <span className="text-white">{'};'}</span>
              </div>
            </div>
          </div>

          {/* Right - Text */}
          <div ref={rightRef} className="reveal-right">
            <h3 className="text-2xl font-bold text-white mb-4">
              A passionate <span className="gradient-text">developer</span> building
              the future of the web
            </h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              I'm Sumit Kumar, a Computer Science Engineering student at Lovely
              Professional University. I love transforming ideas into real-world
              applications using modern web technologies.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Currently, I'm focused on mastering the MERN stack while
              strengthening my Data Structures & Algorithms skills. I believe in
              writing clean, efficient code and continuously learning new
              technologies to stay ahead in the ever-evolving tech landscape.
            </p>

            {/* Highlight cards */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map(({ icon, label, sub }) => (
                <div
                  key={label}
                  className="glass-card p-4 flex items-center gap-3"
                >
                  <div className="hex-icon bg-gradient-to-br from-[#00d4ff] to-[#7b61ff] text-white text-lg">
                    {icon}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{label}</p>
                    <p className="text-gray-400 text-xs">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
