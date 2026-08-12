'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { navLinks } from '@/lib/data'
import { cn } from '@/lib/utils'
import { useScrollDirection } from '@/hooks/use-scroll-direction'

export function Navbar() {
  const { hidden, scrolled } = useScrollDirection()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [active, setActive] = useState('#home')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const sections = navLinks.map((l) => document.querySelector(l.href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s!))
    return () => observer.disconnect()
  }, [])

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-[max(1rem,env(safe-area-inset-top))] left-0 right-0 z-50 safe-x sm:px-6"
        >
          <nav
            className={cn(
              'mx-auto flex max-w-5xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-500 sm:px-6',
              scrolled
                ? 'border-white/10 bg-white/70 shadow-lg shadow-black/5 backdrop-blur-2xl dark:border-white/8 dark:bg-black/60 dark:shadow-gold/5'
                : 'border-white/15 bg-white/50 backdrop-blur-xl dark:border-white/10 dark:bg-black/40',
              scrolled ? 'scale-[0.97]' : 'scale-100',
            )}
          >
            <a href="#home" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-deep text-xs font-bold text-black shadow-[0_0_20px_var(--gold-glow)]">
                MH
              </span>
              <span className="hidden text-sm font-semibold sm:inline dark:text-white">Masab Hassan</span>
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={cn(
                      'relative rounded-lg px-3 py-1.5 text-sm transition-colors',
                      active === link.href
                        ? 'text-gold-deep dark:text-gold'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white',
                    )}
                  >
                    {link.label}
                    {active === link.href && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-x-1 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-gold-light via-gold to-gold-deep"
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              {mounted && (
                <button
                  type="button"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-white/80 text-zinc-700 transition hover:border-gold/50 dark:border-white/10 dark:bg-white/5 dark:text-gold-light"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 lg:hidden dark:border-white/10"
                aria-label="Menu"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
              <a
                href="#contact?type=project"
                className="hidden rounded-xl bg-gradient-to-r from-gold-light via-gold to-gold-deep px-4 py-2 text-xs font-semibold text-black sm:inline-block"
              >
                Start Project
              </a>
            </div>
          </nav>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mx-auto mt-2 max-w-5xl rounded-2xl border border-white/10 bg-white/90 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-2xl lg:hidden dark:bg-black/80"
              >
                <ul className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          'block rounded-lg px-3 py-2 text-sm',
                          active === link.href
                            ? 'bg-gold/10 text-gold-deep'
                            : 'text-zinc-700 dark:text-zinc-300',
                        )}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                  <li className="mt-2 grid gap-2 border-t border-zinc-200/80 pt-3 dark:border-white/10">
                    <a
                      href="#contact?type=project"
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl bg-gradient-to-r from-gold-light via-gold to-gold-deep px-4 py-2.5 text-center text-sm font-semibold text-black"
                    >
                      Start a Project
                    </a>
                    <a
                      href="#careers"
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl border border-gold/40 px-4 py-2.5 text-center text-sm font-semibold text-gold-deep dark:text-gold-light"
                    >
                      Hire for a Role
                    </a>
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  )
}
