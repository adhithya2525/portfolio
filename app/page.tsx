import Hero from '../Hero';
import About from '../About';
import Education from '../Education';
import Skills from '../Skills';
import Projects from '../Projects';
import Achievements from '../Achievements';
import Certifications from '../Certifications';
import CodingProfiles from '../CodingProfiles';
import Contact from '../Contact';
import Navbar from '../Navbar';
import BackToTop from '../BackToTop';
import AnimatedBackground from '../AnimatedBackground';
import LoadingScreen from '../LoadingScreen';

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <CodingProfiles />
        <Contact />
      </main>
      <BackToTop />
    </>
  );
}
