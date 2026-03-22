import { useState, useEffect } from 'react';
import {
  FaGithub, FaLinkedin, FaEnvelope, FaArrowUp, FaHeart, FaCode,
} from 'react-icons/fa';

const socialLinks = [
  { icon: <FaGithub />, href: 'https://github.com/Sumitkumar2501', label: 'GitHub' },
  { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/sumit-kumar-04t', label: 'LinkedIn' },
  { icon: <FaEnvelope />, href: 'mailto:sumit202225@gmail.com', label: 'Email' },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#home" className="text-2xl font-bold">
            <span className="gradient-text">&lt;SK</span>
            <span className="text-white"> /&gt;</span>
          </a>

          {/* Social links */}
          <div className="flex gap-4">
            {socialLinks.map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-300 hover:text-[#00d4ff] hover:border-[#00d4ff]/40 transition-all duration-300 hover:scale-110"
              >
                {icon}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-gray-500 text-sm flex items-center gap-1.5">
            Built with <FaHeart className="text-[#ff6b6b] text-xs" /> &{' '}
            <FaCode className="text-[#00d4ff] text-xs" /> by Sumit Kumar © {new Date().getFullYear()}
          </p>
        </div>
      </div>

      {/* Back to top button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 w-12 h-12 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#7b61ff] text-white flex items-center justify-center shadow-lg shadow-[#00d4ff]/25 z-50 transition-all duration-500 hover:scale-110 ${
          showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <FaArrowUp />
      </button>
    </footer>
  );
}
