import { ArrowUpRight } from 'lucide-react'

type LiveProjectButtonProps = {
  href: string
  className?: string
}

/** Ghost "Live Project" pill. */
export function LiveProjectButton({ href, className = '' }: LiveProjectButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group/live inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium tracking-widest whitespace-nowrap text-[#D7E2EA] uppercase transition-colors duration-300 hover:bg-[#D7E2EA]/10 focus-visible:ring-2 focus-visible:ring-[#D7E2EA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0C0C0C] focus-visible:outline-none sm:px-10 sm:py-3.5 sm:text-base ${className}`}
    >
      <span>Live Project</span>
      <ArrowUpRight
        aria-hidden="true"
        strokeWidth={2.25}
        className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5 sm:h-5 sm:w-5"
      />
    </a>
  )
}
