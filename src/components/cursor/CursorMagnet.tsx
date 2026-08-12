'use client'

import { useEffect, type ReactNode } from 'react'
import { useCursor } from '@/components/cursor/Cursor'

/** Wraps children to magnetize the custom cursor toward the element. */
export function CursorMagnet({ children, className }: { children: ReactNode; className?: string }) {
  const cursor = useCursor()

  useEffect(() => {
    if (!cursor) return
    const els = document.querySelectorAll('[data-magnetic]')
    const onEnter = (e: Event) => {
      const el = e.currentTarget as HTMLElement
      cursor.setMagnet(el.getBoundingClientRect())
    }
    const onLeave = () => cursor.setMagnet(null)
    const onMove = (e: Event) => {
      const el = e.currentTarget as HTMLElement
      cursor.setMagnet(el.getBoundingClientRect())
    }
    els.forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
      el.addEventListener('mousemove', onMove)
    })
    return () => {
      els.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
        el.removeEventListener('mousemove', onMove)
      })
      cursor.setMagnet(null)
    }
  }, [cursor, children])

  return <div className={className}>{children}</div>
}
