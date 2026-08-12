'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export function LoadingScreen() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2200)
    return () => clearTimeout(t)
  }, [])

  if (done) return null

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1.6, duration: 0.6 }}
      onAnimationComplete={() => setDone(true)}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#03050f]"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <div className="absolute inset-0 animate-pulse rounded-full bg-gold/20 blur-2xl" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-gold/40 bg-gradient-to-br from-gold/20 to-transparent">
          <span className="bg-gradient-to-r from-gold-light to-gold bg-clip-text text-2xl font-bold text-transparent">
            MH
          </span>
        </div>
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 text-sm tracking-[0.3em] text-gold-light/60 uppercase"
      >
        Initializing
      </motion.p>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 120 }}
        transition={{ delay: 0.6, duration: 1 }}
        className="mt-4 h-0.5 rounded-full bg-gradient-to-r from-gold to-gold-light"
      />
    </motion.div>
  )
}
