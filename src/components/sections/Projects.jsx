import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import { projects } from '../../data/projects';

export default function Projects({ visible }) {
  return (
    <section id="projects" className="py-16 sm:py-20 px-4 sm:px-6 bg-gray-900/50">
      <div className={`max-w-7xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
        <SectionHeader
          title="Featured Projects"
          subtitle="Some of my recent work and side projects"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <GlassCard key={project.id} className={`transition-all duration-700 delay-${index * 100} group`}>
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-transparent opacity-60" />
              </div>

              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-400 mb-4 text-sm">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                >
                  View Code →
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-pink-400 hover:text-pink-300 transition-colors"
                >
                  Live Demo →
                </a>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}