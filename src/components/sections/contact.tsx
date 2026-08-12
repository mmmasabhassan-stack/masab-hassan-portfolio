'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import { HiLocationMarker, HiMail, HiPhone } from 'react-icons/hi'
import { Briefcase, Code2, Send, Sparkles } from 'lucide-react'
import { inquiryTypes, profile } from '@/lib/data'
import { WorldMap } from '@/components/backgrounds/WorldMap'
import { Aurora } from '@/components/backgrounds/Aurora'
import { Noise } from '@/components/backgrounds/Noise'

export function Contact() {
  const [sent, setSent] = useState(false)
  const [inquiryType, setInquiryType] = useState('project')

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash
      if (hash.includes('type=job')) setInquiryType('job')
      else if (hash.includes('type=project')) setInquiryType('project')
    }
    applyHash()
    window.addEventListener('hashchange', applyHash)
    return () => window.removeEventListener('hashchange', applyHash)
  }, [])

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name'))
    const email = String(data.get('email'))
    const company = String(data.get('company') ?? '')
    const type = String(data.get('inquiryType'))
    const budget = String(data.get('budget') ?? '')
    const message = String(data.get('message'))
    const typeLabel = inquiryTypes.find((t) => t.value === type)?.label ?? type
    const subject = encodeURIComponent(`[${typeLabel}] from ${name}`)
    const body = encodeURIComponent(
      `Inquiry type: ${typeLabel}\nCompany / Org: ${company || '—'}\nBudget / Salary range: ${budget || '—'}\n\n${message}\n\n— ${name} (${email})`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden px-4 py-24 sm:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Aurora intensity="soft" />
        <Noise opacity={0.03} />
      </div>
      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold sm:text-4xl">
            <span className="bg-gradient-to-r from-gold-light via-gold to-gold-deep bg-clip-text text-transparent">
              Let&apos;s Talk
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-zinc-600 dark:text-zinc-400">
            Client project or job opportunity — pick a path and I&apos;ll get back to you.
          </p>
        </motion.div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setInquiryType('project')}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
              inquiryType === 'project'
                ? 'border-gold/50 bg-gold/15 text-gold-deep dark:text-gold-light'
                : 'border-zinc-200/80 text-zinc-600 dark:border-white/10 dark:text-zinc-400'
            }`}
          >
            <Code2 size={14} /> Software Project
          </button>
          <button
            type="button"
            onClick={() => setInquiryType('job')}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
              inquiryType === 'job'
                ? 'border-gold/50 bg-gold/15 text-gold-deep dark:text-gold-light'
                : 'border-zinc-200/80 text-zinc-600 dark:border-white/10 dark:text-zinc-400'
            }`}
          >
            <Briefcase size={14} /> Job Opportunity
          </button>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="rounded-3xl border border-zinc-200/80 bg-white/50 p-6 backdrop-blur-2xl sm:p-8 dark:border-white/8 dark:bg-white/[0.03]"
          >
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
              {inquiryType === 'job' ? 'Role Inquiry' : 'Project Inquiry'}
            </h3>
            <input type="hidden" name="inquiryType" value={inquiryType} />
            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="name" className="text-xs font-medium text-zinc-500">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="mt-1.5 w-full rounded-xl border border-zinc-200/80 bg-white/80 px-4 py-3 text-base outline-none transition focus:border-gold/50 sm:text-sm dark:border-white/10 dark:bg-black/40 dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-xs font-medium text-zinc-500">
                  Your Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-1.5 w-full rounded-xl border border-zinc-200/80 bg-white/80 px-4 py-3 text-base outline-none transition focus:border-gold/50 sm:text-sm dark:border-white/10 dark:bg-black/40 dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="company" className="text-xs font-medium text-zinc-500">
                  {inquiryType === 'job' ? 'Company' : 'Company / Business'}
                </label>
                <input
                  id="company"
                  name="company"
                  className="mt-1.5 w-full rounded-xl border border-zinc-200/80 bg-white/80 px-4 py-3 text-base outline-none transition focus:border-gold/50 sm:text-sm dark:border-white/10 dark:bg-black/40 dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="budget" className="text-xs font-medium text-zinc-500">
                  {inquiryType === 'job' ? 'Salary range (optional)' : 'Budget range (optional)'}
                </label>
                <input
                  id="budget"
                  name="budget"
                  placeholder={inquiryType === 'job' ? 'e.g. $60k–$90k / year' : 'e.g. $2k–$5k project'}
                  className="mt-1.5 w-full rounded-xl border border-zinc-200/80 bg-white/80 px-4 py-3 text-base outline-none transition focus:border-gold/50 sm:text-sm dark:border-white/10 dark:bg-black/40 dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="message" className="text-xs font-medium text-zinc-500">
                  {inquiryType === 'job' ? 'Role details' : 'Project details'}
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder={
                    inquiryType === 'job'
                      ? 'Role title, stack, remote/onsite, why you reached out…'
                      : 'What do you need built? Timeline? Must-have features…'
                  }
                  className="mt-1.5 w-full resize-none rounded-xl border border-zinc-200/80 bg-white/80 px-4 py-3 text-base outline-none transition focus:border-gold/50 sm:text-sm dark:border-white/10 dark:bg-black/40 dark:text-white"
                />
              </div>
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative mt-6 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-gold-light via-gold to-gold-deep py-3.5 text-sm font-semibold text-black"
            >
              <span className="absolute inset-0 bg-white/20 opacity-0 transition group-hover:opacity-100" />
              <Send size={16} className="relative" />
              <span className="relative">Send Message</span>
            </motion.button>
            {sent && <p className="mt-3 text-center text-sm text-emerald-500">Opening your email client…</p>}
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {[
              {
                icon: Sparkles,
                label: 'Client projects',
                value: profile.availabilityProjects,
              },
              {
                icon: Briefcase,
                label: 'Roles',
                value: profile.availabilityJobs,
              },
              { icon: HiLocationMarker, label: 'Location', value: profile.location },
              { icon: HiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
              { icon: HiPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
            ].map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-2xl border border-zinc-200/80 bg-white/50 p-5 backdrop-blur-xl dark:border-white/8 dark:bg-white/[0.03]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10">
                  <Icon className="h-5 w-5 text-gold-deep dark:text-gold" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500">{label}</p>
                  {href ? (
                    <a href={href} className="font-medium text-zinc-900 hover:text-gold-deep dark:text-white">
                      {value}
                    </a>
                  ) : (
                    <p className="font-medium text-zinc-900 dark:text-white">{value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="rounded-2xl border border-zinc-200/80 bg-white/50 p-5 backdrop-blur-xl dark:border-white/8 dark:bg-white/[0.03]">
              <p className="text-xs text-zinc-500">Connect</p>
              <div className="mt-3 flex gap-3">
                <a
                  href={profile.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200/80 transition hover:border-gold/50 dark:border-white/10"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200/80 transition hover:border-gold/50 dark:border-white/10"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 transition hover:border-emerald-400/50 dark:text-emerald-400"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp size={18} />
                </a>
              </div>
            </div>

            <WorldMap />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
