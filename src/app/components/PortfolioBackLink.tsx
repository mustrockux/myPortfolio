import { usePortfolioReducedMotion } from '../hooks/usePortfolioReducedMotion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const MotionLink = motion.create(Link);

type PortfolioDirectionLinkProps = {
  to: string;
  label: string;
  className?: string;
  animateEntrance?: boolean;
};

function PortfolioDirectionLink({ to, label, className = '', animateEntrance = true, direction }: PortfolioDirectionLinkProps & { direction: 'back' | 'next' }) {
  const reduceMotion = usePortfolioReducedMotion();
  const enter = animateEntrance && !reduceMotion;
  const forward = direction === 'next';
  const Icon = forward ? ArrowRight : ArrowLeft;
  const arrow = (
    <Icon
      size={16}
      aria-hidden="true"
      className={`transition-transform duration-300 motion-reduce:transform-none motion-reduce:transition-none ${forward ? 'group-hover:translate-x-1' : 'group-hover:-translate-x-1'}`}
    />
  );

  return (
    <MotionLink
      to={to}
      initial={enter ? { opacity: 0, x: forward ? 20 : -20 } : false}
      animate={{ opacity: 1, x: 0 }}
      transition={enter ? { duration: 0.6, delay: 0.2 } : { duration: 0 }}
      className={`group flex w-fit items-center gap-2 text-muted-foreground uppercase transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 ${className}`}
      style={{ fontFamily: 'var(--font-lato)', fontSize: '13px', fontWeight: 700, letterSpacing: '0.05em' }}
    >
      {!forward && arrow}
      {label}
      {forward && arrow}
    </MotionLink>
  );
}

export function PortfolioBackLink(props: PortfolioDirectionLinkProps) {
  return <PortfolioDirectionLink {...props} direction="back" />;
}

export function PortfolioNextLink(props: PortfolioDirectionLinkProps) {
  return <PortfolioDirectionLink {...props} direction="next" />;
}
