import Hero from '@/components/sections/Hero';
import Intro from '@/components/sections/Intro';
import Projects from '@/components/sections/Projects';
import Awards from '@/components/sections/Awards';
import Experience, { Education } from '@/components/sections/Experience';
import Stack from '@/components/sections/Stack';
import Certifications from '@/components/sections/Certifications';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Intro />
        <Projects />
        <Awards />
        <Experience />
        <Education />
        <Stack />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
