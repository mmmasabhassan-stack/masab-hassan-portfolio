'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ExternalLink, Github } from 'lucide-react'
import { TiltCard } from '@/components/ui/tilt-card'
import { MagneticButton } from '@/components/ui/magnetic-button'
import { projects } from '@/lib/data'

export function Projects() {
  return (
    <section id="projects" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold sm:text-4xl">
            <span className="bg-gradient-to-r from-gold-light via-gold to-gold-deep bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
            Production systems for aviation, billing, logistics, and factory automation & digital presence.
          </p>
        </motion.div>

        <div className="mt-16 space-y-12">
          {projects.map((project, i) => (
            <TiltCard key={project.title}>
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`group relative overflow-hidden rounded-3xl border border-zinc-200/80 bg-white/40 backdrop-blur-xl dark:border-white/8 dark:bg-white/[0.02] ${
                  i % 2 === 1 ? 'lg:flex-row-reverse' : ''
                } flex flex-col lg:flex-row`}
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gold/5 via-transparent to-violet/10 opacity-0 transition group-hover:opacity-100" />

                <div className="relative h-56 w-full shrink-0 overflow-hidden bg-black/20 lg:h-auto lg:min-h-[280px] lg:w-2/5">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-center transition duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent lg:bg-gradient-to-r lg:from-black/20 lg:via-transparent lg:to-transparent" />
                </div>

                <div className="relative flex flex-1 flex-col p-6 sm:p-8 lg:p-10">
                  <p className="text-xs font-medium tracking-wider text-gold-deep uppercase dark:text-gold">
                    {project.client}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-white">
                    {project.title}
                  </h3>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    <p>
                      <span className="font-semibold text-gold-deep dark:text-gold">Problem: </span>
                      {project.problem}
                    </p>
                    <p>
                      <span className="font-semibold text-gold-deep dark:text-gold">Solution: </span>
                      {project.solution}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-gold/20 bg-gold/10 px-2.5 py-1 text-xs font-medium text-gold-deep dark:text-gold-light"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-6 border-t border-zinc-200/80 pt-6 dark:border-white/8">
                    {Object.entries(project.stats).map(([key, val]) => (
                      <div key={key}>
                        <p className="text-lg font-bold text-zinc-900 dark:text-white">{val}</p>
                        <p className="text-xs capitalize text-zinc-500">{key}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <MagneticButton
                      href={project.github}
                      className="border border-zinc-300/80 bg-white/80 text-zinc-800 dark:border-white/10 dark:bg-white/5 dark:text-white"
                    >
                      <Github size={16} /> GitHub
                    </MagneticButton>
                    <MagneticButton
                      href={project.demo}
                      className="bg-gradient-to-r from-gold-light via-gold to-gold-deep text-black"
                    >
                      <ExternalLink size={16} /> Live Demo
                    </MagneticButton>
                  </div>
                </div>
              </motion.article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
