import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getYearsExperience(): number {
  const start = new Date('2020-10-01')
  const now = new Date()
  return Math.max(1, Math.floor((now.getTime() - start.getTime()) / (365.25 * 24 * 60 * 60 * 1000)))
}
