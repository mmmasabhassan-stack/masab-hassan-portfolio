'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { ExternalLink, X, ZoomIn } from 'lucide-react'
import { useState } from 'react'
import { certifications } from '@/lib/data'
import { TiltCard } from '@/components/ui/tilt-card'

export function Certifications() {
  const [active, setActive] = useState<(typeof certifications)[number] | null>(null)

  return (
    <section id="certifications" className="relative overflow-hidden px-4 py-24 sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(232,197,71,0.12),transparent_45%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-black sm:text-5xl">
            <span className="bg-gradient-to-r from-gold via-gold-light to-gold-deep bg-clip-text text-transparent">
              Verified Credentials
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
            EC-Council CHFI · Microsoft DevOps & Azure Admin · NAVTTC Corvit · Stanford / DeepLearning.AI · AWS — tap to zoom.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {certifications.map((cert, i) => (
            <TiltCard key={cert.title}>
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setActive(cert)}
                className="group relative w-full overflow-hidden rounded-3xl border border-zinc-200/80 bg-white/40 text-left backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 transition duration-500 group-hover:opacity-20`} />
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900/40">
                  {cert.image ? (
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-gold">{cert.badge}</div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-gold-light opacity-0 backdrop-blur transition group-hover:opacity-100">
                    <ZoomIn size={14} />
                  </span>
                </div>
                <div className="relative p-5">
                  <span className="rounded-full border border-gold/30 bg-gold/10 px-2 py-0.5 text-[10px] font-bold tracking-wider text-gold-deep uppercase dark:text-gold-light">
                    {cert.badge}
                  </span>
                  <h3 className="mt-3 text-sm font-bold text-zinc-900 dark:text-white">{cert.title}</h3>
                  <p className="mt-1 text-xs text-zinc-500">{cert.issuer}</p>
                  {cert.meta && <p className="mt-2 text-[11px] text-zinc-400">{cert.meta}</p>}
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-gold-deep dark:text-gold"
                    >
                      Verify <ExternalLink size={12} />
                    </a>
                  )}
                </div>
                <motion.div
                  className="pointer-events-none absolute inset-0 rounded-3xl"
                  animate={{
                    boxShadow: [
                      'inset 0 0 0 1px rgba(232,197,71,0.15)',
                      'inset 0 0 0 1px rgba(232,197,71,0.55)',
                      'inset 0 0 0 1px rgba(232,197,71,0.15)',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                />
              </motion.button>
            </TiltCard>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-3xl border border-gold/30 bg-[#03050f] p-4 shadow-[0_0_80px_color-mix(in srgb, var(--gold) 25%, transparent)]"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
                aria-label="Close"
              >
                <X size={18} />
              </button>
              {active.image && (
                <div className="relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <Image src={active.image} alt={active.title} fill className="object-contain" sizes="900px" />
                </div>
              )}
              <div className="mt-4 px-2 pb-2 text-center">
                <h3 className="text-lg font-bold text-white">{active.title}</h3>
                <p className="text-sm text-gold-light">{active.issuer}</p>
                {active.meta && <p className="mt-1 text-xs text-zinc-400">{active.meta}</p>}
                {active.verifyUrl && (
                  <a
                    href={active.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-sm text-gold"
                  >
                    Open verification <ExternalLink size={14} />
                  </a>
                )}
                {active.file && (
                  <a
                    href={active.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 ml-3 inline-flex items-center gap-1 text-sm text-zinc-300"
                  >
                    Download PDF
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
