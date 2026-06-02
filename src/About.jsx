import profileImg from './assets/profile.jpg';

function About() {
  return (
    <div id="about" className="bg-[#243342] text-white px-6 md:px-16 py-12 md:py-20">
      <h2 className="text-center text-3xl md:text-4xl font-bold mb-10 md:mb-16">
        About <span className="text-cyan-400">Me</span>
      </h2>
      <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-start">
        <div className="bg-cyan-400 rounded-xl p-8 text-center w-full md:w-56 flex-shrink-0">
          <img src={profileImg} alt="Ngabo Blaise" className="w-28 h-28 rounded-full object-cover mx-auto mb-4 border-4 border-white" />
          <h3 className="text-[#1e2a38] font-bold text-xl mb-1">Ngabo Blaise</h3>
          <p className="text-[#1e2a38] text-sm">Frontend Developer</p>
          <p className="text-[#1e2a38] text-sm">Backend Developer</p>
          <p className="text-[#1e2a38] text-sm">Graphic Designer</p>
        </div>
        <div className="flex-1">
          <p className="text-gray-300 text-base leading-relaxed mb-10">
            I'm professional web developer with strong skill in HTML, CSS, JavaScript,
            Tailwind, JQuery etc. I have working in this field almost 3 years and all
            projects are complited successfully with 100% client satisfiction.
          </p>
          <h3 className="text-cyan-400 text-xl font-bold mb-2">Education Qualification</h3>
          <div className="border-b-2 border-cyan-400 mb-6" />
          <div className="mb-6">
            <h4 className="text-white text-lg font-semibold mb-1">Diploma in InfoInformation TeTechnology</h4>
            <p className="text-gray-400 text-sm">Institute: Kurigram Polytechnic Institute, Kurigram</p>
            <p className="text-gray-400 text-sm">Session: 2024-27</p>
          </div>
          <div>
            <h4 className="text-white text-lg font-semibold mb-1">A2 IN ElectroElectronic services</h4>
            <p className="text-gray-400 text-sm">Institute: Gaseke TSS</p>
            <p className="text-gray-400 text-sm">Session: 2019-23</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;