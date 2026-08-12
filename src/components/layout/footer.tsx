'use client'

import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'
import { profile } from '@/lib/data'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="safe-bottom border-t border-zinc-200/80 px-4 py-10 dark:border-white/8 sm:px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-2 items-center gap-6 sm:grid-cols-2 lg:flex lg:flex-row lg:justify-between">
        <motion.a
          href="#home"
          whileHover={{ scale: 1.05 }}
          className="col-span-1 flex items-center gap-2 justify-self-start"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-deep text-xs font-bold text-black">
            MH
          </span>
          <span className="font-semibold text-zinc-900 dark:text-white">{profile.name}</span>
        </motion.a>

        <div className="col-span-1 flex gap-3 justify-self-end lg:justify-self-auto">
          {[
            { href: profile.linkedIn, icon: FaLinkedinIn },
            { href: profile.github, icon: FaGithub },
            { href: `mailto:${profile.email}`, icon: HiOutlineMail },
          ].map(({ href, icon: Icon }) => (
            <a
              key={href}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/80 text-zinc-600 transition hover:border-gold/50 hover:text-gold-deep dark:border-white/10 dark:text-zinc-400"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        <p className="col-span-1 text-sm text-zinc-500 justify-self-start lg:justify-self-auto">© {year} {profile.name}. All rights reserved.</p>

        <motion.a
          href="#home"
          whileHover={{ y: -2 }}
          className="col-span-1 flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/80 text-zinc-600 justify-self-end lg:justify-self-auto dark:border-white/10 dark:text-zinc-400"
          aria-label="Back to top"
        >
          <ArrowUp size={16} />
        </motion.a>
      </div>
    </footer>
  )
}
