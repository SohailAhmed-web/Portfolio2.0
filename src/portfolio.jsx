import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import { useScrollSpy } from './hooks/useScrollSpy';

const sections = ['home','about','experience','projects','skills','testimonials','contact'];

export default function Portfolio() {
  const { active, visible } = useScrollSpy(sections);

  return (
    <div className="bg-gray-950 text-white overflow-hidden">
      <Navbar active={active} />
      <Hero visible={visible.home} />
      <About visible={visible.about} />
      <Experience visible={visible.experience} />
      <Projects visible={visible.projects} />
      <Skills visible={visible.skills} />
      <Testimonials visible={visible.testimonials} />
      <Contact visible={visible.contact} />
      <Footer />
      <ScrollToTop />
    </div>
  );
}
