import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import { services } from '../../data/services';

export default function About({ visible }) {
  return (
    <section id="about" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className={`max-w-7xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
        <SectionHeader
          title="About Me"
          subtitle="Passionate about creating beautiful and functional web experiences"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold">Hello! I'm Sohail Ahmed</h3>
            <p className="text-gray-400 text-sm sm:text-base">
              I'm a passionate Frontend Developer with over 4 years of experience building modern,
              responsive web applications. I specialize in React and love turning complex problems
              into simple, beautiful, and intuitive designs.
            </p>
            <p className="text-gray-400 text-sm sm:text-base">
              When I'm not coding, you can find me exploring new technologies, contributing to
              open-source projects, or sharing my knowledge through blog posts and mentoring.
            </p>
            <div className="flex flex-wrap gap-4 sm:gap-6 pt-4">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-purple-400">50+</div>
                <div className="text-gray-400 text-xs sm:text-sm">Projects Completed</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-purple-400">30+</div>
                <div className="text-gray-400 text-xs sm:text-sm">Happy Clients</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-purple-400">4+</div>
                <div className="text-gray-400 text-xs sm:text-sm">Years Experience</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map((service) => (
              <GlassCard key={service.id}>
                <div className="text-3xl sm:text-4xl mb-3">{service.icon}</div>
                <h4 className="font-semibold text-sm sm:text-base mb-2">{service.title}</h4>
                <p className="text-gray-400 text-xs sm:text-sm">{service.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
        