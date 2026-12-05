import { ChevronRight } from 'lucide-react';
import { PortfolioPrimaryLink } from './PortfolioActions';
import { PROCESS_PATH } from '../../seo/config';

export function MyProcess() {
  return (
    <section id="process" aria-labelledby="home-process-title" className="px-4 py-12 sm:px-8 md:px-16 md:py-16">
      <div className="mx-auto max-w-[1800px]">
        <p className="portfolio-section-heading mb-8">
          Process
        </p>
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-20">
          <h2 id="home-process-title" className="portfolio-display-heading md:text-5xl lg:col-span-4">
            Design with clarity and purpose
          </h2>
          <div className="max-w-2xl space-y-6 lg:col-span-8">
            <p className="portfolio-body-copy text-foreground">
              I help teams understand the people who use complex technical products. I bring research, systems thinking, and AI-assisted analysis together to make problems clearer and design responsibly.
            </p>
            <p className="portfolio-body-copy text-foreground">
              Every feature I design is measured by its impact, its clarity, and its respect for the people using it. Whether I'm working on observability, developer experience, or AI-assisted workflows, my aim is the same: create tools that make difficult work feel supported, intuitive, and meaningful.
            </p>
            <PortfolioPrimaryLink to={PROCESS_PATH}>
              My Process
              <ChevronRight size={16} aria-hidden="true" className="portfolio-action-chevron" />
            </PortfolioPrimaryLink>
          </div>
        </div>
      </div>
    </section>
  );
}
