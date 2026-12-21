import { MotionConfig } from 'framer-motion';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';

export default function App() {
  return (
    // Respect the OS "reduce motion" setting: transform animations are skipped, fades stay.
    <MotionConfig reducedMotion="user">
      <main className="bg-[#0C0C0C] font-sans" style={{ overflowX: 'clip', backgroundColor: '#0C0C0C' }}>
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
      </main>
    </MotionConfig>
  );
}
