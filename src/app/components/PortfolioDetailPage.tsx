import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface PortfolioDetailPageProps {
  id: string;
  label: string;
  labelClassName?: string;
  title: string;
  displayTitle?: boolean;
  subtitle?: string;
  intro?: ReactNode;
  actions?: ReactNode;
  divider?: boolean;
  onClose?: () => void;
  children: ReactNode;
}

export function PortfolioDetailPage({ id, label, labelClassName = 'text-xs font-black tracking-widest uppercase', title, displayTitle = false, subtitle, intro, actions, divider = true, onClose, children }: PortfolioDetailPageProps) {
  const titleId = `${id}-title`;
  return (
    <motion.article
      aria-labelledby={titleId}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="portfolio-page-start mx-auto min-h-screen max-w-[1200px] px-6 pb-20 sm:px-10 lg:px-16"
      style={{ fontFamily: 'var(--font-lato)' }}
    >
      <header className={divider ? "mb-12 border-b border-border pb-8" : "mb-12"}>
        <div className="relative">
          <p className={labelClassName}>{label}</p>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="absolute right-0 top-0 flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
              aria-label={`Close ${label.toLowerCase()}`}
            >
              <X size={19} aria-hidden="true" />
            </button>
          )}
        </div>
        <h1 id={titleId} className={`mt-2 ${displayTitle ? "portfolio-display-heading sm:text-6xl" : "portfolio-section-heading"} ${onClose ? "pr-14" : ""}`}>{title}</h1>
        {subtitle && <p className="portfolio-h4 mt-4">{subtitle}</p>}
        {intro && <p className="portfolio-body-copy mt-4 max-w-3xl">{intro}</p>}
        {actions && <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">{actions}</div>}
      </header>
      {children}
    </motion.article>
  );
}

export function DetailSectionHeading({ id, divider = true, children }: { id?: string; divider?: boolean; children: ReactNode }) {
  return <h2 id={id} className={divider ? "portfolio-section-heading mb-5 border-b border-border pb-2" : "portfolio-section-heading mb-5"}>{children}</h2>;
}

export function DetailSubheading({ children }: { children: ReactNode }) {
  return <h3 className="portfolio-detail-subheading">{children}</h3>;
}
