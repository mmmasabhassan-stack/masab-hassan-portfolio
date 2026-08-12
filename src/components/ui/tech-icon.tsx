'use client'

import {
  SiDocker,
  SiFirebase,
  SiGit,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si'
import { FaJava, FaMicrosoft, FaBrain } from 'react-icons/fa'
import { cn } from '@/lib/utils'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'Next.js': SiNextdotjs,
  React: SiReact,
  'Node.js': SiNodedotjs,
  TypeScript: SiTypescript,
  Java: FaJava,
  Python: SiPython,
  'Tailwind CSS': SiTailwindcss,
  Tailwind: SiTailwindcss,
  PostgreSQL: SiPostgresql,
  Git: SiGit,
  Docker: SiDocker,
  Prisma: SiPrisma,
  Vercel: SiVercel,
  Firebase: SiFirebase,
  'Azure AI': FaMicrosoft,
  'Machine Learning': FaBrain,
  'Deep Learning': FaBrain,
}

type TechIconProps = {
  name: string
  className?: string
}

export function TechIcon({ name, className }: TechIconProps) {
  const Icon = iconMap[name]
  if (!Icon) {
    return (
      <span className={cn('flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-xs font-bold', className)}>
        {name.slice(0, 2)}
      </span>
    )
  }
  return <Icon className={cn('h-8 w-8', className)} aria-hidden />
}

export { iconMap }
