import { useEffect } from 'react';
import ScrollToTop from '../components/ScrollToTop.jsx';
import Footer from '../layouts/Footer.jsx';
import Navbar from '../layouts/Navbar.jsx';
import About from '../sections/About.jsx';
import Contact from '../sections/Contact.jsx';
import Education from '../sections/Education.jsx';
import Experience from '../sections/Experience.jsx';
import Hero from '../sections/Hero.jsx';
import Projects from '../sections/Projects.jsx';
import Skills from '../sections/Skills.jsx';
import { updateDocumentMeta } from '../utils/seo.js';

export const PAGE_TITLE = 'Varad Prasad Deodikar — Frontend Developer | React.js';

export default function PortfolioPage({ isDark, onToggleTheme }) {
  useEffect(() => {
    updateDocumentMeta({
      title: PAGE_TITLE,
      description:
        'Varad Prasad Deodikar is a Frontend Developer in Pune, India with 2+ years of experience building responsive, scalable web applications with React.js, Next.js, Redux Toolkit and Tailwind CSS.',
    });
  }, []);

  return (
    <>
      <Navbar isDark={isDark} onToggleTheme={onToggleTheme} />
      <main id="main">
        <Hero />
        <div className="divide-y divide-line/60">
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
