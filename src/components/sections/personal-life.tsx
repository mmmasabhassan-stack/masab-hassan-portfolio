'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Bike, Heart, Mic2, PawPrint, Sparkles, Users } from 'lucide-react'
import { personalLife } from '@/lib/data'

export function PersonalLife() {
  const events = personalLife.highlights.find((h) => h.icon === 'events')!
  const travel = personalLife.highlights.find((h) => h.icon === 'travel')!
  const pets = personalLife.highlights.find((h) => h.icon === 'pets')!

  return (
    <section id="life" className="relative overflow-hidden px-4 py-28 sm:px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-0 h-80 w-80 rounded-full bg-gold/10 blur-[100px]" />
        <div className="absolute right-0 bottom-1/4 h-96 w-96 rounded-full bg-gold-deep/12 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-gold-deep uppercase dark:text-gold-light">
            <Heart size={14} className="fill-gold text-gold" /> Personal
          </span>
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">
            <span className="bg-gradient-to-r from-gold-light via-gold to-gold-deep bg-clip-text text-transparent">
              {personalLife.headline}
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {personalLife.intro}
          </p>
        </motion.div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {personalLife.traits.map((trait, i) => (
            <motion.span
              key={trait}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-full border border-gold/25 bg-white/50 px-3 py-1.5 text-xs font-medium text-zinc-700 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
            >
              {trait}
            </motion.span>
          ))}
        </div>

        {/* Qawali Night — kept as requested */}
        {personalLife.stories.map((story) => (
          <motion.div
            key={story.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 overflow-hidden rounded-[2rem] border border-gold/20 bg-white/40 backdrop-blur-2xl dark:border-white/10 dark:bg-black/40"
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative grid grid-cols-2 gap-2 p-3 sm:p-4">
                {story.images.map((src, i) => (
                  <motion.div
                    key={src}
                    whileHover={{ scale: 1.02 }}
                    className="relative min-h-[220px] overflow-hidden rounded-2xl sm:min-h-[320px]"
                  >
                    <Image
                      src={src}
                      alt={`${story.title} photo ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </motion.div>
                ))}
                <motion.div
                  animate={{ opacity: [0.4, 0.9, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="pointer-events-none absolute inset-4 rounded-2xl border border-gold/20"
                />
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-10">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-royal/30 bg-royal/10 px-3 py-1 text-xs font-semibold text-royal dark:text-royal">
                  <Mic2 size={14} /> Stage moment
                </div>
                <h3 className="mt-4 text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-white">
                  {story.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-gold-deep dark:text-gold">{story.place}</p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {story.description}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  That night reinforced what I already knew from student life: I thrive when people gather —
                  hosting, organizing, and keeping the room alive.
                </p>

                {/* Related: Campus & Corporate Events */}
                <div className="mt-6 rounded-2xl border border-gold/20 bg-gold/5 p-4 dark:bg-gold/10">
                  <div className="flex items-center gap-2 text-gold-deep dark:text-gold">
                    <Users size={16} />
                    <h4 className="text-sm font-bold">{events.title}</h4>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {events.description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Blog-style: left text | center vertical photos | right text */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-gold-deep uppercase dark:text-gold">
              Journal
            </p>
            <h3 className="mt-2 text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-white">
              Roads, Dogs &amp; Everyday Joy
            </h3>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[1fr_minmax(220px,280px)_1fr] lg:gap-10">
            {/* Left copy */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8 lg:pt-8 lg:text-right"
            >
              <div>
                <div className="inline-flex items-center gap-2 text-gold-deep lg:flex-row-reverse dark:text-gold">
                  <Bike size={18} />
                  <h4 className="text-lg font-bold text-zinc-900 dark:text-white">{travel.title}</h4>
                </div>
                <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                  {travel.description}
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-200/80 bg-white/40 p-5 backdrop-blur dark:border-white/10 dark:bg-white/[0.03] lg:ml-auto lg:max-w-md">
                <p className="text-xs font-semibold tracking-wider text-gold-deep uppercase dark:text-gold">
                  On the move
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  Meetings, interviews, client visits — I am ready to show up anywhere in Islamabad.
                  Mobility is part of how I work.
                </p>
              </div>
            </motion.div>

            {/* Center collage photo */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative mx-auto w-full max-w-[300px]"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] border border-gold/40 shadow-[0_0_60px_color-mix(in srgb, var(--gold) 25%, transparent)]"
              >
                <Image
                  src="/images/life/loyal-powerful.png"
                  alt="Loyal. Powerful. Unstoppable. — Cane Corso & Honda"
                  fill
                  className="object-cover object-center"
                  sizes="300px"
                  priority={false}
                />
                <motion.div
                  animate={{
                    boxShadow: [
                      'inset 0 0 0 1px rgba(232,197,71,0.2)',
                      'inset 0 0 0 1px rgba(232,197,71,0.7)',
                      'inset 0 0 0 1px rgba(232,197,71,0.2)',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="pointer-events-none absolute inset-0 rounded-[1.75rem]"
                />
              </motion.div>
              <p className="mt-4 text-center text-xs font-medium tracking-wider text-gold-deep/90 uppercase dark:text-gold/90">
                Loyal · Powerful · Unstoppable
              </p>
            </motion.div>

            {/* Right copy */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8 lg:pt-8"
            >
              <div>
                <div className="inline-flex items-center gap-2 text-gold-deep dark:text-gold">
                  <PawPrint size={18} />
                  <h4 className="text-lg font-bold text-zinc-900 dark:text-white">{pets.title}</h4>
                </div>
                <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                  {pets.description}
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-200/80 bg-white/40 p-5 backdrop-blur dark:border-white/10 dark:bg-white/[0.03] lg:max-w-md">
                <p className="text-xs font-semibold tracking-wider text-gold-deep uppercase dark:text-gold">
                  Home base
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  Dog shows, quiet mornings with animals, and a garden to tend — these keep me balanced
                  between shipping code and living fully.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.article>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl border border-gold/25 bg-gradient-to-r from-gold/10 via-royal/5 to-gold/10 p-6 text-center sm:p-8"
        >
          <Sparkles className="mx-auto h-6 w-6 text-gold" />
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            Whether it is a product standup, a client meeting across Islamabad, or a team celebration —
            I aim to be the best vibe anyone can have in their office: skilled, social, and genuinely enjoyable to work with.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
