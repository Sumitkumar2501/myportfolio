import { FaFileDownload, FaEye } from 'react-icons/fa';
import SectionTitle from './SectionTitle';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Resume() {
  const ref = useScrollReveal();

  return (
    <section id="resume" className="section-padding relative">
      <div className="orb orb-green w-[300px] h-[300px] top-10 right-0" />

      <div className="max-w-3xl mx-auto px-6 text-center" ref={ref}>
        <SectionTitle
          title="Resume"
          subtitle="Download my resume to learn more about my experience"
        />

        <div className="reveal glass-card p-10 max-w-xl mx-auto">
          {/* Decorative resume icon */}
          <div className="mx-auto w-24 h-24 rounded-3xl bg-gradient-to-br from-[#00d4ff] to-[#7b61ff] flex items-center justify-center text-white text-4xl mb-6 animate-glow-pulse">
            <FaFileDownload />
          </div>

          <h3 className="text-xl font-bold text-white mb-2">Sumit Kumar</h3>
          <p className="text-gray-400 text-sm mb-8">
            Full Stack Developer • B.Tech CSE • LPU Punjab
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/resume.pdf"
              download
              className="glow-btn"
            >
              <FaFileDownload /> Download PDF
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="glow-btn glow-btn-outline"
            >
              <FaEye /> View Resume
            </a>
          </div>

          <p className="text-gray-500 text-xs mt-6">
            Place your resume file as <code className="text-[#00d4ff]">public/resume.pdf</code>
          </p>
        </div>
      </div>
    </section>
  );
}
