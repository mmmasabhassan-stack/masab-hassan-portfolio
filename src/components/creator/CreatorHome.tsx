'use client'

import { MotionConfig } from 'framer-motion'
import { AboutSection } from './sections/AboutSection'
import { CertificationsSection } from './sections/CertificationsSection'
import { ContactSection } from './sections/ContactSection'
import { ExperienceSection } from './sections/ExperienceSection'
import { HeroSection } from './sections/HeroSection'
import { HobbiesSection } from './sections/HobbiesSection'
import { MarqueeSection } from './sections/MarqueeSection'
import { NowSection } from './sections/NowSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { ServicesSection } from './sections/ServicesSection'

/** The "3D creator" homepage design, filled with your content from src/lib/data.ts. */
export function CreatorHome({ fontClassName }: { fontClassName: string }) {
  return (
    // Respect the OS "reduce motion" setting: transform animations are skipped, fades stay.
    <MotionConfig reducedMotion="user">
      <div className={`creator-root ${fontClassName}`} style={{ overflowX: 'clip' }}>
        <main>
          <HeroSection />
          <MarqueeSection />
          <NowSection />
          <AboutSection />
          <ServicesSection />
          <ProjectsSection />
          <ExperienceSection />
          <CertificationsSection />
          <HobbiesSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  )
}
