import { ArrowLeft } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';

const MotionLink = motion.create(Link);

export function PortfolioBackLink({ to, label, className = "" }: { to: string; label: string; className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <MotionLink
      to={to}
      initial={reduceMotion ? false : { opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.2 }}
      className={`group flex w-fit items-center gap-2 text-muted-foreground uppercase transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 ${className}`}
      style={{ fontFamily: 'var(--font-lato)', fontSize: '13px', fontWeight: 700, letterSpacing: '0.05em' }}
    >
      <ArrowLeft size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" />
      {label}
    </MotionLink>
  );
}
