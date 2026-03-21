import { FaCertificate, FaExternalLinkAlt } from 'react-icons/fa';
import SectionTitle from './SectionTitle';
import { useMultiReveal } from '../hooks/useScrollReveal';

const certificates = [
    {
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    date: '02-02-2026',
    image: '/certificates/cloud.jpg',
    link: 'https://drive.google.com/file/d/1IDGZ4a8g_Sjc2s6sLcRDrCeSAp5sFrbT/view?usp=sharing',
    color: 'from-[#ff6b6b] to-[#ee5a24]',
  },
  {
    title: 'Data Structures & Algorithms',
    issuer: 'Lovely Professional University',
    date: '25-07-2025',
    image: '/certificates/DSA.jpg',
    link: 'https://files.lpu.in/umsweb/skilldevcourse/SkillDevelopmentCertificates/12319537_845_20_08_2025.pdf',
    color: 'from-[#7b61ff] to-[#ff6b6b]',
  },
        {
    title: 'Packet Switching Network and Algorithms',
    issuer: 'Coursera',
    date: '27-11-2024',
    image: '/certificates/packet.jpeg',
    link: 'https://coursera.org/share/fc9b354d0795fed6a9b458539faf8ac4',
    color: 'from-[#00ff88] to-[#00d4ff]',
  },
          {
    title: 'Fundamental of Network Communication',
    issuer: 'Coursera',
    date: '20-10-2024',
    image: '/certificates/network.jpeg',
    link: 'https://coursera.org/share/9253ca007b900511d928e8c9929fc8ac',
    color: 'from-[#00ff88] to-[#00d4ff]',
  },
      {
    title: 'The Bits and Bytes of Computer Network',
    issuer: 'Coursera',
    date: '24-09-2024',
    image:'/certificates/bits.jpg',
    link: 'https://coursera.org/share/1bdf592dddb5f45d5916bdb58015879a',
    color: 'from-[#00ff88] to-[#00d4ff]',
  },
  
  {
    title: 'Introduction to Hardware and Operating System',
    issuer: 'Coursera',
    date: '19-09-2024',
    image:'/certificates/hardware.jpeg',
    link: 'https://coursera.org/share/a16ba35e738d648b47a965c7fbd6a5a1',
    color: 'from-[#00ff88] to-[#00d4ff]',
  },
  
  {
    title: 'Propulsive Communication Skills for Career Success',
    issuer: 'Lovely Professional University',
    date: '08-05-2024',
    image: '/certificates/Engcommunication.jpg',
    link: 'https://files.lpu.in/umsweb/skilldevcourse/SkillDevelopmentCertificates/12319537_403_06_14_2024.PDF',
    color: 'from-[#00ff88] to-[#00d4ff]',
  },
  
  {
    title: 'The Complete Python Bootcamp from Zero to Hero in python',
    issuer: 'Udemy',
    date: '07-02-2024',
    image:'/certificates/python.jpg',
    link: 'https://www.udemy.com/certificate/UC-f699dd93-22ea-43c1-af81-d5a122ecab25/',
    color: 'from-[#00ff88] to-[#00d4ff]',
  }
  
  

];

export default function Certificates() {
  const containerRef = useMultiReveal();

  return (
    <section id="certificates" className="section-padding relative">
      <div className="orb orb-green w-[300px] h-[300px] bottom-10 -left-16" />

      <div className="max-w-7xl mx-auto px-6" ref={containerRef}>
        <SectionTitle
          title="Certificates"
          subtitle="Courses and certifications I've completed"
        />

<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {certificates.map((cert) => (
    <div key={cert.title} className="reveal glass-card overflow-hidden group">

      {/* Certificate Image */}
<div className="h-56 w-full overflow-hidden flex items-center justify-center 
bg-gradient-to-br from-[#0f172a] via-[#020617] to-[#0f172a] 
relative">
  
  {/* Glow Effect */}
  <div className="absolute w-40 h-40 bg-cyan-500/20 blur-3xl rounded-full"></div>

  <img
    src={cert.image}
    alt={cert.title}
    className="relative w-[90%] h-[90%] object-contain rounded-lg shadow-2xl group-hover:scale-105 transition duration-300"
  />
</div>

      {/* Certificate Details */}
      <div className="p-5 text-center">
        <h3 className="text-white font-bold text-sm mb-1">{cert.title}</h3>
        <p className="text-gray-400 text-xs">{cert.issuer}</p>
        <p className="text-gray-500 text-xs mb-4">{cert.date}</p>

        <a
          href={cert.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-[#00d4ff] hover:text-[#00ff88]"
        >
          View Full Certificate <FaExternalLinkAlt />
        </a>
      </div>

    </div>
  ))}
</div>
      </div>
    </section>
  );
}
