export default function Footer() {
  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com', icon: '💻' },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: '💼' },
    { name: 'Twitter', url: 'https://twitter.com', icon: '🐦' },
    { name: 'Email', url: 'mailto:sohail@example.com', icon: '📧' },
  ];

  return (
    <footer className="bg-gray-900 border-t border-white/10 py-8 sm:py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-8">
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              Sohail Ahmed
            </h3>
            <p className="text-gray-400 text-sm sm:text-base">
              Frontend Developer specializing in React and modern web technologies.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm sm:text-base">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <a href="#about" className="text-gray-400 hover:text-purple-400 transition-colors text-sm sm:text-base">About</a>
              <a href="#projects" className="text-gray-400 hover:text-purple-400 transition-colors text-sm sm:text-base">Projects</a>
              <a href="#contact" className="text-gray-400 hover:text-purple-400 transition-colors text-sm sm:text-base">Contact</a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm sm:text-base">Connect</h4>
            <div className="flex gap-3 sm:gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl sm:text-2xl hover:scale-110 transition-transform"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center text-gray-400 text-xs sm:text-sm border-t border-white/10 pt-6 sm:pt-8">
          © {new Date().getFullYear()} Sohail Ahmed. All rights reserved.
        </div>
      </div>
    </footer>
  );
}