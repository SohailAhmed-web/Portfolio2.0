import { useTypingEffect } from '../../hooks/useTypingEffect';
import profileImage from '../../assets/sohail.png';

export default function Hero({ visible }) {
  const roles = [
    'Frontend Developer 💻',
    'UI/UX Enthusiast 🎨',
    'React Specialist ⚛️',
    'Problem Solver 🚀',
    'JavaScript Expert 🔥',
    'Web Designer 🌟',
    'Creative Thinker 💡',
    'Full-Stack Developer 🛠️'
  ];
  const typed = useTypingEffect(roles, 80, 2500);

  return (
    <section id="home" className="min-h-screen flex items-center py-16 sm:py-20 px-4 sm:px-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-40 sm:w-72 h-40 sm:h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-48 sm:w-96 h-48 sm:h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className={`w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center transition-all duration-1000 relative z-10 ${visible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
        
        <div className="space-y-6">
          <span className="inline-block px-6 py-2 border border-purple-500/30 rounded-full text-sm bg-purple-500/10 backdrop-blur-sm hover:bg-purple-500/20 transition-all duration-300 animate-bounce">
            ✨ Available for Freelance
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
            Sohail Ahmed
          </h1>

          <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-300 min-h-[2rem]">
            {typed}<span className="animate-pulse text-purple-400">|</span>
          </h2>

          <p className="text-gray-400 max-w-xl text-base sm:text-lg leading-relaxed">
            Building modern, scalable, high-performance user interfaces with React & modern tooling.
          </p>

          <div className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4 pt-4">
            <a 
              href="#projects" 
              className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 text-sm sm:text-base"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Explore Work
                <svg className="w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-pink-700 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
            </a>
            
            <a 
              href="#contact" 
              className="group relative px-6 sm:px-8 py-3 sm:py-4 border-2 border-purple-500 rounded-lg font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 text-sm sm:text-base"
            >
              <span className="relative z-10 flex items-center justify-center gap-2 group-hover:text-white transition-colors">
                Contact Me
                <svg className="w-4 sm:w-5 h-4 sm:h-5 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-3 sm:gap-4 pt-4 flex-wrap">
            {[
              { icon: '💻', label: 'GitHub', url: 'https://github.com' },
              { icon: '💼', label: 'LinkedIn', url: 'https://linkedin.com' },
              { icon: '🐦', label: 'Twitter', url: 'https://twitter.com' }
            ].map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-full hover:bg-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                title={social.label}
              >
                <span className="text-lg sm:text-xl group-hover:scale-125 transition-transform">{social.icon}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Profile Image Section */}
        <div className="relative flex items-center justify-center w-full mt-8 lg:mt-0">
          {/* Animated Rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="absolute w-[250px] h-[250px] sm:w-[320px] sm:h-[320px] md:w-[420px] md:h-[420px] rounded-full border-2 border-purple-500/20 animate-spin-slow"></div>
            <div className="absolute w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] md:w-[460px] md:h-[460px] rounded-full border-2 border-pink-500/20 animate-spin-slower"></div>
            <div className="absolute w-[310px] h-[310px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] rounded-full border border-purple-500/10 animate-spin-reverse"></div>
          </div>

          {/* Floating Particles */}
          <div className="absolute inset-0">
            <div className="absolute top-5 sm:top-10 left-5 sm:left-10 w-2 sm:w-3 h-2 sm:h-3 bg-purple-400 rounded-full animate-float"></div>
            <div className="absolute top-10 sm:top-20 right-5 sm:right-10 w-1.5 sm:w-2 h-1.5 sm:h-2 bg-pink-400 rounded-full animate-float" style={{animationDelay: '0.5s'}}></div>
            <div className="absolute bottom-10 sm:bottom-20 left-10 sm:left-20 w-1.5 sm:w-2 h-1.5 sm:h-2 bg-blue-400 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
            <div className="absolute bottom-5 sm:bottom-10 right-10 sm:right-20 w-2 sm:w-3 h-2 sm:h-3 bg-purple-300 rounded-full animate-float" style={{animationDelay: '1.5s'}}></div>
          </div>

          {/* Profile Image Container */}
          <div className="relative group">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-300 animate-pulse"></div>
            
            {/* Image Frame */}
            <div className="relative w-[220px] h-[220px] sm:w-[300px] sm:h-[300px] md:w-[380px] md:h-[380px] rounded-full border-4 border-white/10 overflow-hidden bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm group-hover:border-purple-500/50 transition-all duration-300 group-hover:scale-105">
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-transparent to-pink-600/20"></div>
              
              {/* Profile Image */}
              <img
                src={profileImage}
                alt="Sohail Ahmed"
                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 sm:pb-6">
                <span className="text-white font-semibold text-sm sm:text-lg">Frontend Developer</span>
              </div>
            </div>

            {/* Status Badge */}
            <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 bg-green-500 w-5 sm:w-6 h-5 sm:h-6 rounded-full border-4 border-gray-950 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
