'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { FadeIn } from '../FadeIn'
import { LiveProjectButton } from '../LiveProjectButton'
import { PROJECTS, type ProjectCardData } from '../content'

export function ProjectsSection() {
  const stackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] })
  const totalCards = PROJECTS.length

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pt-20 pb-16 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 sm:pb-20 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32 md:pb-24"
    >
      <FadeIn
        as="h2"
        y={40}
        className="hero-heading mb-16 text-center leading-none font-black tracking-tight uppercase sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Projects
      </FadeIn>

      <div ref={stackRef} className="relative mx-auto max-w-[1600px]">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            progress={scrollYProgress}
            range={[index / totalCards, 1]}
            targetScale={1 - (totalCards - 1 - index) * 0.03}
          />
        ))}
      </div>
    </section>
  )
}

type ProjectCardProps = {
  project: ProjectCardData
  index: number
  progress: MotionValue<number>
  range: [number, number]
  targetScale: number
}

function ProjectCard({ project, index, progress, range, targetScale }: ProjectCardProps) {
  const scale = useTransform(progress, range, [1, targetScale])

  return (
    <div className="sticky top-24 h-[85vh] md:top-32">
      <motion.article
        style={{ scale, top: `${index * 28}px` }}
        className="relative origin-top rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        {/* Top row: number, client, name, and the live link or tech stack */}
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 sm:mb-6 md:mb-8">
          <div className="flex min-w-0 items-end gap-4 sm:gap-6">
            <span
              className="hero-heading shrink-0 leading-none font-black"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {project.number}
            </span>
            <div className="flex min-w-0 flex-col gap-1 pb-1 sm:gap-2 sm:pb-2">
              <span
                className="font-light tracking-widest text-[#D7E2EA]/60 uppercase"
                style={{ fontSize: 'clamp(0.7rem, 1.1vw, 0.95rem)' }}
              >
                {project.client}
              </span>
              <h3
                className="leading-tight font-medium text-[#D7E2EA] uppercase"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          {project.href ? (
            <LiveProjectButton href={project.href} />
          ) : (
            <ul className="hidden flex-wrap gap-2 sm:flex">
              {project.technologies.slice(0, 4).map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-[#D7E2EA]/25 px-3 py-1.5 text-[11px] font-medium tracking-widest text-[#D7E2EA]/80 uppercase"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* 40% column: impact + challenge panels. 60% column: the project image. */}
        <div className="grid gap-3 sm:grid-cols-[2fr_3fr] sm:gap-4">
          <div className="hidden flex-col gap-3 sm:flex sm:gap-4">
            <Panel className="project-img-top justify-center">
              <Stats stats={project.stats} />
            </Panel>
            <Panel className="project-img-bottom">
              <span className="text-[10px] font-medium tracking-widest text-[#D7E2EA]/50 uppercase sm:text-[11px]">
                The challenge
              </span>
              <p className="line-clamp-4 text-[13px] leading-relaxed font-light text-[#D7E2EA]/85 md:line-clamp-5 lg:text-sm xl:text-base">
                {project.problem}
              </p>
            </Panel>
          </div>

          <div className="group/img relative isolate h-[220px] overflow-hidden rounded-[32px] bg-[#151515] sm:h-auto sm:rounded-[50px] md:rounded-[60px]">
            <Image
              src={project.image}
              alt={`${project.name} preview`}
              fill
              draggable={false}
              sizes="(min-width: 1600px) 900px, (min-width: 640px) 58vw, 100vw"
              className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] select-none group-hover/img:scale-[1.04]"
            />
          </div>

          <div className="sm:hidden">
            <Stats stats={project.stats} />
          </div>
        </div>
      </motion.article>
    </div>
  )
}

function Panel({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div
      className={`flex flex-col gap-2 overflow-hidden rounded-[28px] border border-[#D7E2EA]/10 bg-white/[0.03] px-5 py-5 md:rounded-[40px] md:px-6 md:py-6 lg:px-8 ${className}`}
    >
      {children}
    </div>
  )
}

function Stats({ stats }: { stats: [string, string][] }) {
  return (
    <ul className="grid grid-cols-3 gap-2 text-center">
      {stats.map(([label, value]) => (
        <li key={label} className="min-w-0">
          <span className="hero-heading block text-2xl leading-none font-black sm:text-[length:clamp(1rem,2.2vw,2.75rem)]">
            {value}
          </span>
          <span className="mt-2 block truncate text-[10px] font-medium tracking-widest text-[#D7E2EA]/60 uppercase sm:text-[11px]">
            {label}
          </span>
        </li>
      ))}
    </ul>
  )
}
