import { ArrowUpRight } from 'lucide-react';

type LiveProjectButtonProps = {
  href?: string;
  className?: string;
};

const BASE_CLASSES =
  'group/live inline-flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-300 hover:bg-[#D7E2EA]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0C0C0C] sm:px-10 sm:py-3.5 sm:text-base';

/** Ghost "Live Project" pill. Renders a link when there is a URL, otherwise a button. */
export default function LiveProjectButton({ href, className = '' }: LiveProjectButtonProps) {
  const content = (
    <>
      <span>Live Project</span>
      <ArrowUpRight
        aria-hidden="true"
        strokeWidth={2.25}
        className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5 sm:h-5 sm:w-5"
      />
    </>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={`${BASE_CLASSES} ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={`${BASE_CLASSES} ${className}`}>
      {content}
    </button>
  );
}
