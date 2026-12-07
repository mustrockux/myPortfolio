import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { PortfolioBackLink } from './PortfolioBackLink';

interface PortfolioDetailPageProps {
  id: string;
  label?: string;
  labelClassName?: string;
  breadcrumb?: { to: string; parent: string; current: string };
  title: string;
  displayTitle?: boolean;
  subtitle?: string;
  intro?: ReactNode;
  actions?: ReactNode;
  divider?: boolean;
  back?: { to: string; label: string };
  children: ReactNode;
}

export function PortfolioDetailPage({ id, label, labelClassName = 'text-xs font-black tracking-widest uppercase', breadcrumb, title, displayTitle = false, subtitle, intro, actions, divider = true, back, children }: PortfolioDetailPageProps) {
  const titleId = `${id}-title`;
  return (
    <motion.article
      aria-labelledby={titleId}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="portfolio-page-start portfolio-second-level min-h-screen"
      style={{ fontFamily: 'var(--font-lato)' }}
    >
      <header className={divider ? "mb-12 border-b border-border pb-8" : "mb-12"}>
        {back && !breadcrumb && <PortfolioBackLink {...back} className="mb-16" />}
        {breadcrumb ? (
          <nav aria-label="Breadcrumb" className="portfolio-section-heading portfolio-breadcrumb">
            <ol className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <li>
                <Link to={breadcrumb.to}>{breadcrumb.parent}</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{breadcrumb.current}</li>
            </ol>
          </nav>
        ) : (
          label ? <p className={labelClassName}>{label}</p> : null
        )}
        <h1 id={titleId} className={`mt-2 ${displayTitle ? "portfolio-display-heading" : "portfolio-section-heading"}`}>{title}</h1>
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

export function DetailSubheading({ children, as: Heading = 'h3' }: { children: ReactNode; as?: 'h2' | 'h3' }) {
  return <Heading className="portfolio-detail-subheading">{children}</Heading>;
}
