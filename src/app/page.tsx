import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { Hero } from '@/components/sections/hero'
import { Stats } from '@/components/sections/stats'
import { About } from '@/components/sections/about'
import { Services } from '@/components/sections/services'
import { Process } from '@/components/sections/process'
import { Skills } from '@/components/sections/skills'
import { Projects } from '@/components/sections/projects'
import { DegreeShowcase } from '@/components/sections/degree-showcase'
import { ExperienceTimeline } from '@/components/sections/experience'
import { Certifications } from '@/components/sections/certifications'
import { PersonalLife } from '@/components/sections/personal-life'
import { Careers } from '@/components/sections/careers'
import { FAQ } from '@/components/sections/faq'
import { Contact } from '@/components/sections/contact'
import { AuroraDivider } from '@/components/transitions/AuroraDivider'
import { ParticleDivider } from '@/components/transitions/ParticleDivider'
import { BeamDivider } from '@/components/transitions/BeamDivider'
import { WaveDivider } from '@/components/transitions/WaveDivider'
import { GridDivider } from '@/components/transitions/GridDivider'
import { GradientDivider } from '@/components/transitions/GradientDivider'
import { CircuitDivider } from '@/components/transitions/CircuitDivider'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <AuroraDivider />
        <About />
        <ParticleDivider />
        <Services />
        <Process />
        <BeamDivider />
        <Skills />
        <ParticleDivider />
        <Projects />
        <CircuitDivider />
        <DegreeShowcase />
        <ExperienceTimeline />
        <GradientDivider />
        <Certifications />
        <PersonalLife />
        <GridDivider />
        <Careers />
        <FAQ />
        <AuroraDivider />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
