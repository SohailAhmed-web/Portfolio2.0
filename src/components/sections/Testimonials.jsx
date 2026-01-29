import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import { testimonials } from '../../data/testimonials';

export default function Testimonials({ visible }) {
  return (
    <section id="testimonials" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className={`max-w-7xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
        <SectionHeader
          title="Testimonials"
          subtitle="What c lients and colleagues say about working with me"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <GlassCard key={testimonial.id} className={`transition-all duration-700 delay-${index * 100}`}>
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 sm:w-16 h-12 sm:h-16 rounded-full object-cover border-2 border-purple-500 flex-shrink-0"
                />
                <div>
                  <h4 className="font-bold text-sm sm:text-base">{testimonial.name}</h4>
                  <p className="text-xs sm:text-sm text-gray-400">{testimonial.position}</p>
                </div>
              </div>
              
              <p className="text-gray-300 italic text-xs sm:text-sm">"{testimonial.text}"</p>
              
              <div className="flex gap-1 mt-4 text-lg sm:text-xl">
                {'⭐'.repeat(5)}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}