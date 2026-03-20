import { useState } from 'react';
import {
  FaEnvelope, FaPhone, FaLinkedin, FaGithub,
  FaPaperPlane, FaMapMarkerAlt,
} from 'react-icons/fa';
import SectionTitle from './SectionTitle';
import { useMultiReveal } from '../hooks/useScrollReveal';

const contactInfo = [
  {
    icon: <FaEnvelope />,
    label: 'Email',
    value: 'sumit202225@gmail.com',
    href: 'mailto:sumit202225@gmail.com',
    color: 'from-[#00d4ff] to-[#7b61ff]',
  },
  {
    icon: <FaPhone />,
    label: 'Phone',
    value: '+91 8809368864',
    href: 'tel:+918809368864',
    color: 'from-[#00ff88] to-[#00d4ff]',
  },
  {
    icon: <FaLinkedin />,
    label: 'LinkedIn',
    value: 'Sumit-kumar-04t',
    href: 'https://www.linkedin.com/in/sumit-kumar-04t',
    color: 'from-[#0077b5] to-[#00d4ff]',
  },
  {
    icon: <FaGithub />,
    label: 'GitHub',
    value: 'Sumitkumar2501',
    href: 'https://github.com/Sumitkumar2501',
    color: 'from-[#7b61ff] to-[#ff6b6b]',
  },
];

export default function Contact() {
  const containerRef = useMultiReveal();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    // Simulate sending — replace with actual API call
    setTimeout(() => {
      alert('Message sent successfully! (Connect to a backend to make this real)');
      setFormData({ name: '', email: '', message: '' });
      setSending(false);
    }, 1200);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="orb orb-purple w-[400px] h-[400px] top-0 -left-32" />
      <div className="orb orb-blue w-[300px] h-[300px] bottom-20 -right-20" />

      <div className="max-w-7xl mx-auto px-6" ref={containerRef}>
        <SectionTitle
          title="Contact Me"
          subtitle="Let's connect and build something amazing together"
        />

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="reveal-left space-y-6">
            <h3 className="text-2xl font-bold text-white mb-2">Get in Touch</h3>
            <p className="text-gray-400 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of something great. Feel free to reach
              out!
            </p>

            <div className="space-y-4 mt-8">
              {contactInfo.map(({ icon, label, value, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-4 flex items-center gap-4 group"
                >
                  <div className={`hex-icon bg-gradient-to-br ${color} text-white text-lg shrink-0 group-hover:scale-110 transition-transform`}>
                    {icon}
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">{label}</p>
                    <p className="text-white font-medium text-sm">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="reveal-right">
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
              <div>
                <label className="text-sm text-gray-300 mb-1.5 block">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff] focus:ring-1 focus:ring-[#00d4ff]/30 transition-all"
                />
              </div>
              <div>
                <label className="text-sm text-gray-300 mb-1.5 block">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff] focus:ring-1 focus:ring-[#00d4ff]/30 transition-all"
                />
              </div>
              <div>
                <label className="text-sm text-gray-300 mb-1.5 block">Message</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff] focus:ring-1 focus:ring-[#00d4ff]/30 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="glow-btn w-full justify-center"
              >
                {sending ? (
                  'Sending...'
                ) : (
                  <>
                    Send Message <FaPaperPlane />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
