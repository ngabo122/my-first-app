import profileImg from './assets/profile.jpg';

function ProfileCard() {
  return (
    <div className="bg-[#2d3e50] min-h-screen text-white font-sans">

      {/* Navigation */}
      <nav className="flex justify-between items-center px-6 md:px-16 py-6 md:py-8 flex-wrap gap-4">

        <h1 className="text-cyan-400 font-bold text-xl">
          Ngabo Blaise
        </h1>

        <div className="flex flex-wrap gap-6 md:gap-10">
          <a
            href="#home"
            className="text-white font-bold hover:text-cyan-400 transition"
          >
            Home
          </a>

          <a
            href="#about"
            className="text-white hover:text-cyan-400 transition"
          >
            About
          </a>

          <a
            href="#skills"
            className="text-white hover:text-cyan-400 transition"
          >
            Skills
          </a>

          <a
            href="#services"
            className="text-white hover:text-cyan-400 transition"
          >
            Services
          </a>

          <a
            href="#portfolio"
            className="text-white hover:text-cyan-400 transition"
          >
            Portfolio
          </a>

          <a
            href="#contact"
            className="text-white hover:text-cyan-400 transition"
          >
            Contact
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-16 py-10 md:py-20 gap-10">

        {/* Left Text */}
        <div className="max-w-xl text-center md:text-left">

          <p className="text-sm tracking-widest text-gray-400 mb-2">
            WELCOME TO MY WORLD
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mb-3">
            Hi, I'm{' '}
            <span className="text-cyan-400">
              Ngabo Blaise
            </span>
          </h1>

          <h3 className="text-xl md:text-2xl text-gray-400 mb-6">
            Professional Web Developer
          </h3>

          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
            I'm a professional web developer with strong
            skills in HTML, CSS, JavaScript, Tailwind,
            React, and jQuery. I have been working in this
            field for almost 3 years, and all projects
            have been completed successfully with 100%
            client satisfaction.
          </p>

          {/* Contact Button */}
          <a
            href="#contact"
            className="inline-block bg-cyan-400 text-[#1e2a38] font-bold px-10 py-3 rounded hover:bg-cyan-300 transition text-lg"
          >
            Contact Me
          </a>

        </div>

        {/* Right Photo */}
        <div className="flex-shrink-0">
          <img
            src={profileImg}
            alt="Ngabo Blaise"
            className="w-64 h-64 md:w-96 md:h-96 object-cover rounded-full border-4 border-cyan-400 shadow-lg shadow-cyan-400/30"
          />
        </div>

      </div>
    </div>
  );
}

export default ProfileCard;