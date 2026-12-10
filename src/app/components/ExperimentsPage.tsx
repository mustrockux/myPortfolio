import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DetailSectionHeading, DetailSubheading, PortfolioDetailPage } from './PortfolioDetailPage';
import { PortfolioActionButton } from './PortfolioActions';
import { EXPERIMENTS_LABEL, IDEAS_PATH } from '../../seo/config';

const EXPERIMENTS = [
  {
    title: 'Evals as a design tool',
    question: "What if designers defined “good” before the model ever answered?",
    teaser: 'Prototyping rubrics, golden examples, and review flows that turn design judgment into something a team can test, and keep testing as the model changes.',
  },
  {
    title: 'Show your work',
    question: 'How can people see what an AI actually did?',
    teaser: 'Interfaces that reveal which context an assistant used, which tools it reached for, and where to step in and correct it, without reading a log file.',
  },
  {
    title: 'Asking permission well',
    question: 'When should an agent stop and check in?',
    teaser: 'Approval moments that keep people in control of consequential actions without turning every task into a wall of confirmation dialogs.',
  },
  {
    title: 'Confidence you can read',
    question: 'What does uncertainty look like when it’s designed for people?',
    teaser: 'Signals that tell you how much to trust an answer, and what to do next, instead of a percentage nobody knows how to act on.',
  },
];

export function ExperimentsPage({ onContact }: { onContact: () => void }) {
  return (
    <PortfolioDetailPage
      id="experiments"
      label={EXPERIMENTS_LABEL}
      labelClassName="portfolio-section-heading"
      title="What I’m exploring with AI"
      displayTitle
      divider={false}
    >
      <div className="space-y-6">
        <p className="portfolio-body-copy text-foreground">
          This is where I’ll share the prototypes and side projects I’m building to understand AI from the inside: how it should behave, how people come to trust it, and what designers bring to the systems behind the screen.
        </p>
        <p className="portfolio-body-copy text-foreground">
          The first experiments are still on the bench. Here’s a look at what I’m working through.
        </p>
      </div>
      <p className="portfolio-h4 mt-8 inline-flex items-center gap-2.5 rounded-full border border-border px-4 py-1.5 text-foreground">
        <span aria-hidden="true" className="relative flex size-2">
          <span className="absolute inline-flex size-full rounded-full bg-brand-accent opacity-60 motion-safe:animate-ping" />
          <span className="relative inline-flex size-2 rounded-full bg-brand-accent" />
        </span>
        Coming soon
      </p>

      <section className="mt-16" aria-labelledby="experiments-bench">
        <DetailSectionHeading id="experiments-bench">On the bench</DetailSectionHeading>
        <ol>
          {EXPERIMENTS.map((experiment, index) => (
            <li key={experiment.title} className="grid gap-4 border-b border-border py-8 last:border-b-0 lg:grid-cols-12 lg:gap-x-12">
              <div className="lg:col-span-4">
                <p className="portfolio-h4" aria-hidden="true">{String(index + 1).padStart(2, '0')}</p>
                <DetailSubheading>{experiment.title}</DetailSubheading>
              </div>
              <div className="max-w-3xl lg:col-span-8">
                <p className="portfolio-display-heading portfolio-display-heading--ink !text-2xl !leading-snug">{experiment.question}</p>
                <p className="portfolio-body-copy mt-3 text-foreground">{experiment.teaser}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 grid gap-4 lg:grid-cols-12 lg:gap-x-12" aria-labelledby="experiments-follow">
        <div className="lg:col-span-4">
          <DetailSectionHeading divider={false} id="experiments-follow">Want a first look?</DetailSectionHeading>
        </div>
        <div className="max-w-3xl lg:col-span-8">
          <p className="portfolio-body-copy text-foreground">
            If one of these overlaps with something you’re building or thinking about, I’d love to compare notes.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <PortfolioActionButton type="button" aria-haspopup="dialog" onClick={onContact}>
              Contact me
              <ChevronRight size={16} aria-hidden="true" className="portfolio-action-chevron" />
            </PortfolioActionButton>
            <Link to={IDEAS_PATH} className="portfolio-secondary-action">
              Read my ideas
            </Link>
          </div>
        </div>
      </section>
    </PortfolioDetailPage>
  );
}
