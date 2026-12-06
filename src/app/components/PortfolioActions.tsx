import { usePortfolioReducedMotion } from '../hooks/usePortfolioReducedMotion';
import type { ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import { Link } from 'react-router-dom';

const MotionLink = motion.create(Link);

function useActionMotion(variant: 'primary' | 'secondary', disabled = false) {
  const reduceMotion = usePortfolioReducedMotion();
  if (reduceMotion || disabled) return {};
  return variant === 'primary'
    ? { whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 } }
    : { whileHover: { x: 4 }, whileTap: { scale: 0.98 } };
}

export function PortfolioPrimaryLink({ to, children }: { to: string; children: ReactNode }) {
  const actionMotion = useActionMotion('primary');
  return <MotionLink to={to} className="portfolio-primary-action" {...actionMotion}>{children}</MotionLink>;
}

export function PortfolioActionButton({ variant = 'primary', className, disabled, ...props }: HTMLMotionProps<'button'> & { variant?: 'primary' | 'secondary' }) {
  const actionMotion = useActionMotion(variant, disabled);
  return <motion.button {...props} disabled={disabled} className={`portfolio-${variant}-action ${className ?? ''}`} {...actionMotion} />;
}

export function PortfolioActionAnchor({ variant = 'primary', ...props }: HTMLMotionProps<'a'> & { variant?: 'primary' | 'secondary' }) {
  const actionMotion = useActionMotion(variant);
  return <motion.a {...props} className={`portfolio-${variant}-action`} {...actionMotion} />;
}
