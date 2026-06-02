const services = [
  { id: 1, title: 'Web Design', description: 'I am professional Web Developer. I have designed more than 50 web template for my client. You can hire me for design your personal, business or other website template. You can trust me. I complied your work with your full satisfaction.', highlighted: false },
  { id: 2, title: 'Web Development', description: 'I am professional Web Developer. I have designed more than 50 web template for my client. You can hire me for design your personal, business or other website template. You can trust me. I complied your work with your full satisfaction.', highlighted: true },
  { id: 3, title: 'Graphic Design', description: 'I am professional Web designer. I have designed more than 50 web template for my client. You can hire me for design your personal, business or other website template. You can trust me. I complied your work with your full satisfaction.', highlighted: false },
];

function ServiceCard({ title, description, highlighted }) {
  return (
    <div className={`bg-[#1e2a38] rounded-xl p-8 flex flex-col items-center gap-5 flex-1 min-w-64 text-center ${highlighted ? 'border-2 border-cyan-400' : 'border-2 border-transparent'}`}>
      <h3 className="text-cyan-400 text-2xl font-bold">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
      <button className="mt-auto border border-cyan-400 text-cyan-400 px-8 py-2 rounded hover:bg-cyan-400 hover:text-[#1e2a38] transition">
        Hire Me
      </button>
    </div>
  );
}

function Services() {
  return (
    <div id="services" className="bg-[#243342] px-6 md:px-16 py-12 md:py-20">
      <h2 className="text-center text-3xl md:text-4xl font-bold text-white mb-10 md:mb-14">
        My <span className="text-cyan-400">Services</span>
      </h2>
      <div className="flex flex-col md:flex-row gap-8">
        {services.map(service => (
          <ServiceCard key={service.id} {...service} />
        ))}
      </div>
    </div>
  );
}

export default Services;