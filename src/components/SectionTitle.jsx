import { useScrollReveal } from '../hooks/useScrollReveal';

export default function SectionTitle({ title, subtitle }) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="reveal text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold gradient-text inline-block mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-400 text-lg max-w-xl mx-auto">{subtitle}</p>
      )}
      <div className="mt-4 mx-auto w-24 h-1 rounded-full bg-gradient-to-r from-[#00d4ff] to-[#7b61ff]" />
    </div>
  );
}
