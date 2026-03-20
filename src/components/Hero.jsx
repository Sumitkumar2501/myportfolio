import { useState, useEffect } from 'react';
import { FaArrowRight, FaDownload } from 'react-icons/fa';

const roles = [
  'Full Stack Developer',
  'Problem Solver',
  'MERN Stack Enthusiast',
  'DSA Practitioner',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && text.length < currentRole.length) {
      timeout = setTimeout(() => setText(currentRole.slice(0, text.length + 1)), 80);
    } else if (!isDeleting && text.length === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text.length > 0) {
      timeout = setTimeout(() => setText(text.slice(0, -1)), 40);
    } else if (isDeleting && text.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Decorative orbs */}
      <div className="orb orb-blue w-[500px] h-[500px] -top-40 -right-40" />
      <div className="orb orb-purple w-[400px] h-[400px] bottom-20 -left-32" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Terminal tag */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm text-gray-300">
          <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
          Available for opportunities
        </div>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-tight mb-6">
          <span className="text-white">Hi, I'm </span>
          <span className="gradient-text">Sumit</span>
          <br />
          <span className="gradient-text">Kumar</span>
        </h1>

        {/* Typewriter */}
        <div className="text-xl md:text-2xl text-gray-300 mb-4 h-10 flex items-center justify-center gap-1 font-mono">
          <span className="text-[#00d4ff]">&gt;</span>
          <span>{text}</span>
          <span
            className="inline-block w-[3px] h-6 bg-[#00d4ff] ml-1"
            style={{ animation: 'typewriter-blink 0.8s step-end infinite' }}
          />
        </div>

        {/* Subtitle */}
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          CSE student at Lovely Professional University, passionate about crafting
          modern web applications and solving complex problems with elegant code.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 justify-center">
          <a href="#projects" className="glow-btn">
            View Projects <FaArrowRight />
          </a>
          <a href="#resume" className="glow-btn glow-btn-outline">
            <FaDownload /> Download Resume
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-5 h-9 border-2 border-gray-500 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2.5 bg-[#00d4ff] rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
