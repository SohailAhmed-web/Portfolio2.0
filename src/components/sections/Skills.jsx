import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import { skills } from '../../data/skills';

export default function Skills({ visible }) {
  const SkillBar = ({ name, level }) => (
    <div className="mb-4">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-sm text-gray-400">{level}%</span>
      </div>
      <div className="w-full bg-gray-800 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-purple-500 to-pink-600 h-2 rounded-full transition-all duration-1000"
          style={{ width: visible ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-16 sm:py-20 px-4 sm:px-6 bg-gray-900/50">
      <div className={`max-w-7xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
        <SectionHeader
          title="Skills & Technologies"
          subtitle="Technologies I work with to bring ideas to life"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <GlassCard>
            <h3 className="text-xl font-bold mb-6 text-purple-400">Frontend</h3>
            {skills.frontend.map((skill) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} />
            ))}
          </GlassCard>

          <GlassCard>
            <h3 className="text-xl font-bold mb-6 text-pink-400">Backend</h3>
            {skills.backend.map((skill) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} />
            ))}
          </GlassCard>

          <GlassCard>
            <h3 className="text-xl font-bold mb-6 text-blue-400">Tools</h3>
            {skills.tools.map((skill) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} />
            ))}
          </GlassCard>
        </div>
      </div>
    </section>
  );
}