import { useState } from 'react';

const projects = [
  { id: 1, label: 'Web Design', img: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=400' },
  { id: 2, label: 'Web Design', img: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=400' },
  { id: 3, label: 'Web Design', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400' },
  { id: 4, label: 'Web Design', img: 'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=400' },
  { id: 5, label: 'Web Design', img: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400' },
  { id: 6, label: 'Web Design', img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400' },
];

function ProjectCard({ label, img }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-xl overflow-hidden cursor-pointer h-48 md:h-52"
    >
      <img src={img} alt={label} className={`w-full h-full object-cover transition-transform duration-300 ${hovered ? 'scale-105' : 'scale-100'}`} />
      <div className="absolute top-3 left-3 bg-cyan-400 text-[#1e2a38] text-xs font-bold px-3 py-1 rounded">{label}</div>
      {hovered && (
        <div className="absolute inset-0 bg-cyan-400/20 flex items-center justify-center text-4xl">🔗</div>
      )}
    </div>
  );
}

function Portfolio() {
  return (
    <div id="portfolio" className="bg-[#1e2a38] px-6 md:px-16 py-12 md:py-20">
      <h2 className="text-center text-3xl md:text-4xl font-bold text-white mb-10 md:mb-14">
        My <span className="text-cyan-400">Portfolio</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {projects.map(project => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </div>
  );
}

export default Portfolio;