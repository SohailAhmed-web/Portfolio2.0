import { useState } from 'react';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';

export default function Contact({ visible }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Message sent successfully! (Demo mode - no actual email sent)');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setStatus(''), 5000);
  };

  const contactInfo = [
    { icon: '📧', label: 'Email', value: 'sohail@example.com', link: 'mailto:sohail@example.com' },
    { icon: '📱', label: 'Phone', value: '+1 234 567 890', link: 'tel:+1234567890' },
    { icon: '📍', label: 'Location', value: 'San Francisco, CA', link: null },
    { icon: '💼', label: 'LinkedIn', value: '/in/sohailahmed', link: 'https://linkedin.com' },
  ];

  return (
    <section id="contact" className="py-16 sm:py-20 px-4 sm:px-6 bg-gray-900/50">
      <div className={`max-w-7xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
        <SectionHeader
          title="Get In Touch"
          subtitle="Let's work together on your next project"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <GlassCard>
            <h3 className="text-xl sm:text-2xl font-bold mb-6">Contact Information</h3>
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center gap-3 sm:gap-4">
                  <span className="text-2xl sm:text-3xl flex-shrink-0">{info.icon}</span>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm text-gray-400">{info.label}</div>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-purple-400 hover:text-purple-300 transition-colors text-xs sm:text-base truncate"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <div className="text-white text-xs sm:text-base">{info.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 sm:mt-8">
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Available For:</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-purple-500/20 border border-purple-500/30 rounded-full text-xs sm:text-sm">
                  Freelance Projects
                </span>
                <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-pink-500/20 border border-pink-500/30 rounded-full text-xs sm:text-sm">
                  Consulting
                </span>
                <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-xs sm:text-sm">
                  Full-time Roles
                </span>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-xl sm:text-2xl font-bold mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs sm:text-sm mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 bg-gray-800 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none transition-colors text-sm"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs sm:text-sm mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 bg-gray-800 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none transition-colors text-sm"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs sm:text-sm mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-3 sm:px-4 py-2 bg-gray-800 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none transition-colors resize-none text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-2.5 sm:py-3 rounded-lg font-semibold transition-all duration-300 text-sm sm:text-base"
              >
                Send Message
              </button>

              {status && (
                <div className="text-center text-green-400 text-xs sm:text-sm mt-2">
                  {status}
                </div>
              )}
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}