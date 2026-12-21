import { motion } from 'framer-motion';
import { CONTACT_HREF } from '../data/content';

type ContactButtonProps = {
  href?: string;
  className?: string;
};

/** Gradient "Contact Me" pill with a light sweep, springy hover and press. */
export default function ContactButton({ href = CONTACT_HREF, className = '' }: ContactButtonProps) {
  return (
    <motion.a
      href={href}
      className={`contact-button relative inline-flex select-none items-center justify-center overflow-hidden whitespace-nowrap rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base ${className}`}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
    >
      <span aria-hidden="true" className="contact-button__shine" />
      <span className="relative">Contact Me</span>
    </motion.a>
  );
}
