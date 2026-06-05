const skills = [
  { id: 1, name: 'HTML - 5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { id: 2, name: 'CSS - 3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { id: 3, name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { id: 4, name: 'Java Script', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { id: 5, name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { id: 6, name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  { id: 7, name: 'Adobe Photoshop', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg' },
  { id: 8, name: 'Adobe Illustrator', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg' },
];

function SkillCard({ name, icon }) {
  return (
    <div className="flex items-center gap-5 mb-8">
      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-gray-500 flex items-center justify-center bg-[#1e2d3d] flex-shrink-0">
        <img src={icon} alt={name} className="w-10 h-10 md:w-12 md:h-12" />
      </div>
      <h3 className="text-white text-lg md:text-xl font-semibold">{name}</h3>
    </div>
  );
}

function SkillsList() {
  const leftSkills = skills.filter((_, i) => i % 2 === 0);
  const rightSkills = skills.filter((_, i) => i % 2 !== 0);

  return (
    <div id="skills" className="bg-[#1e2a38] px-6 md:px-16 py-12 md:py-20">
      <h2 className="text-center text-3xl md:text-4xl font-bold text-white mb-10 md:mb-14">
        My <span className="text-cyan-400">Skills</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
        <div>{leftSkills.map(skill => <SkillCard key={skill.id} {...skill} />)}</div>
        <div>{rightSkills.map(skill => <SkillCard key={skill.id} {...skill} />)}</div>
      </div>
    </div>
  );
}

export default SkillsList;