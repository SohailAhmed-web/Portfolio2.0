import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import { experiences } from '../../data/experience';

export default function Experience({ visible }) {
  return (
    <section id="experience" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className={`max-w-7xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
        <SectionHeader
          title="Work Experience"
          subtitle="My professional journey and achievements"
        />

        <div className="space-y-6 sm:space-y-8">
          {experiences.map((exp, index) => (
            <GlassCard key={exp.id} className={`transition-all duration-700 delay-${index * 100}`}>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-purple-400">{exp.position}</h3>
                  <p className="text-lg text-gray-300">{exp.company}</p>
                </div>
                <span className="text-gray-400 mt-2 md:mt-0">{exp.period}</span>
              </div>
              
              <p className="text-gray-400 mb-4">{exp.description}</p>
              
              <div className="space-y-2">
                <h4 className="font-semibold text-sm text-gray-300">Key Achievements:</h4>
                <ul className="list-disc list-inside space-y-1">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="text-gray-400 text-sm">{achievement}</li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}