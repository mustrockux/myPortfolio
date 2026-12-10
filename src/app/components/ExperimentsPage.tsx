import type { ComponentType } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DetailSectionHeading, DetailSubheading, PortfolioDetailPage } from './PortfolioDetailPage';
import { PortfolioActionButton } from './PortfolioActions';
import {
  ConfidenceGraphic,
  EvalsGraphic,
  LoopGraphic,
  PermissionGraphic,
  ShowYourWorkGraphic,
  VoiceRecallGraphic,
} from './ExperimentGraphics';
import { EXPERIMENTS_LABEL, IDEAS_PATH, PROCESS_PATH } from '../../seo/config';

type Experiment = {
  title: string;
  question: string;
  teaser: string;
  Graphic: ComponentType;
  link?: { href: string; label: string };
};

const EXPERIMENTS: Experiment[] = [
  {
    title: 'Evals as a design tool',
    question: "What if designers defined “good” before the model ever answered?",
    teaser: 'Prototyping rubrics, golden examples, and review flows that turn design judgment into something a team can test, and keep testing as the model changes.',
    Graphic: EvalsGraphic,
  },
  {
    title: 'Design sprint with Knowunity',
    question: 'Could saying it out loud help it stick?',
    teaser: 'A quick, playful sprint with the learning app Knowunity, exploring how voice could help students recall what they’ve studied.',
    Graphic: VoiceRecallGraphic,
  },
  {
    title: 'A process you can play with',
    question: 'What if a process diagram invited you to touch it?',
    teaser: 'My Process page turns a long scroll into one loop you can drag around. Each lap ends back at the start, because iterating is the process.',
    Graphic: LoopGraphic,
    link: { href: PROCESS_PATH, label: 'Try the loop' },
  },
  {
    title: 'Show your work',
    question: 'How can people see what an AI actually did?',
    teaser: 'Interfaces that reveal which context an assistant used, which tools it reached for, and where to step in and correct it, without reading a log file.',
    Graphic: ShowYourWorkGraphic,
  },
  {
    title: 'Asking permission well',
    question: 'When should an agent stop and check in?',
    teaser: 'Approval moments that keep people in control of consequential actions without turning every task into a wall of confirmation dialogs.',
    Graphic: PermissionGraphic,
  },
  {
    title: 'Confidence you can read',
    question: 'What does uncertainty look like when it’s designed for people?',
    teaser: 'Signals that tell you how much to trust an answer, and what to do next, instead of a percentage nobody knows how to act on.',
    Graphic: ConfidenceGraphic,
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
          A few have already shipped; most are still on the bench. Here’s a look at what I’m working through.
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
          {EXPERIMENTS.map(({ title, question, teaser, Graphic, link }, index) => (
            <li key={title} className="grid gap-4 border-b border-border py-8 last:border-b-0 lg:grid-cols-12 lg:gap-x-12">
              <div className="flex items-start gap-5 lg:col-span-4">
                <Graphic />
                <div className="pt-1">
                  <p className="portfolio-h4" aria-hidden="true">{String(index + 1).padStart(2, '0')}</p>
                  <DetailSubheading>{title}</DetailSubheading>
                </div>
              </div>
              <div className="max-w-3xl lg:col-span-8">
                <p className="portfolio-display-heading portfolio-display-heading--ink !text-2xl !leading-snug">{question}</p>
                <p className="portfolio-body-copy mt-3 text-foreground">{teaser}</p>
                {link && (
                  <Link to={link.href} className="portfolio-secondary-action mt-4">
                    {link.label}
                    <ChevronRight size={16} aria-hidden="true" className="portfolio-action-chevron" />
                  </Link>
                )}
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
