import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LoopDial, LoopDialMessage } from './LoopDial';
import { LOOP_DIAL_EASE, useLoopDial } from '../hooks/useLoopDial';
import { DetailSectionHeading, PortfolioDetailPage } from './PortfolioDetailPage';
import { PortfolioPrimaryLink } from './PortfolioActions';
import { usePortfolioReducedMotion } from '../hooks/usePortfolioReducedMotion';
import { EXPERIMENTS_LABEL, EXPERIMENTS_PATH, WHEN_TO_AGENTIC_LABEL, WORK_PREVIEWS, workPath } from '../../seo/config';

const STEPS = [
  {
    title: 'Repeatable steps',
    short: 'Repeatable',
    question: 'Is it a set of known, repeatable steps?',
    description: 'Start with the workflow, not the model. If people already follow the same steps each time, an agent can follow them too. If every case needs fresh judgment, it stays with people.',
    signals: ['The steps can be written down', 'Experts agree on the order', 'Exceptions are rare and easy to spot'],
  },
  {
    title: 'Runs at scale',
    short: 'Scale',
    question: 'Is it high-volume, and can it run deterministically?',
    description: 'An agent earns its place on work that happens many times a day. The same input should lead to the same path, so the work can run at scale without a person steering every run.',
    signals: ['It happens many times a day', 'The same input leads to the same steps', 'Each run saves real work, and it adds up'],
  },
  {
    title: 'Measurable results',
    short: 'Measurable',
    question: 'Can you quantify and check the result?',
    description: 'If you can’t tell whether the agent got it right, you can’t trust it to act. Look for an output you can measure, ideally checked automatically before a person sees it.',
    signals: ['There’s a clear definition of done', 'A test, sandbox, or eval can check it', 'Mistakes are caught before they reach customers'],
  },
  {
    title: 'Add the agent',
    short: 'Agent',
    question: 'Passed all three? Add the agent.',
    description: 'Start with the agent preparing the work and a person deciding. Widen its role only as evaluations prove it out, and keep anything hard to undo with people until its result can be checked first.',
    signals: ['The agent proposes, a person decides', 'Evidence comes with every suggestion', 'Re-check the criteria as the agent earns trust'],
  },
];

const STEP_ITEMS = STEPS.map(({ title, short }) => ({ label: title, shortLabel: short }));


function AgenticLoop() {
  const reduceMotion = usePortfolioReducedMotion();
  const dial = useLoopDial(STEPS.length);
  const { active } = dial;
  const step = STEPS[active];

  const panelMotion = reduceMotion
    ? { initial: false as const, animate: { opacity: 1 }, exit: { opacity: 0, transition: { duration: 0 } } }
    : {
      initial: { opacity: 0, y: 10, filter: 'blur(6px)' },
      animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.35, ease: LOOP_DIAL_EASE } },
      exit: { opacity: 0, y: -8, filter: 'blur(6px)', transition: { duration: 0.18 } },
    };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-x-16">
      <div className="lg:col-span-6">
        <LoopDial dial={dial} items={STEP_ITEMS} label="Agentic framework steps" idPrefix="agentic" panelId="agentic-step-panel" />
        <LoopDialMessage dial={dial}>And around again. Re-check each step as the agent earns trust.</LoopDialMessage>
      </div>

      <div id="agentic-step-panel" role="tabpanel" aria-labelledby={`agentic-tab-${active}`} className="lg:col-span-6 lg:min-h-[32rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} {...panelMotion}>
            <p className="portfolio-h4">Step {String(active + 1).padStart(2, '0')}</p>
            <h3 className="portfolio-display-heading portfolio-display-heading--ink mt-2">{step.question}</h3>
            <p className="portfolio-body-copy mt-5 text-foreground">{step.description}</p>
            <ul className="mt-5 space-y-1">
              {step.signals.map((signal) => (
                <li key={signal} className="portfolio-body-copy flex gap-3 text-foreground before:mt-[0.7em] before:size-1.5 before:shrink-0 before:rounded-full before:bg-brand-accent before:content-['']">
                  {signal}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
        <div className="mt-8 flex items-center gap-6">
          <button type="button" onClick={dial.previous} className="portfolio-secondary-action">
            <ChevronLeft size={16} aria-hidden="true" />
            Previous
          </button>
          <button type="button" onClick={dial.next} className="portfolio-secondary-action">
            {active === STEPS.length - 1 ? 'Start again' : 'Next'}
            <ChevronRight size={16} aria-hidden="true" className="portfolio-action-chevron" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function WhenToAgenticPage() {
  return (
    <PortfolioDetailPage
      id="when-to-agentic"
      breadcrumb={{ to: EXPERIMENTS_PATH, parent: EXPERIMENTS_LABEL, current: WHEN_TO_AGENTIC_LABEL }}
      title={WHEN_TO_AGENTIC_LABEL}
      displayTitle
      divider={false}
    >
      <div className="space-y-6">
        <p className="portfolio-display-heading portfolio-display-heading--ink !text-2xl !leading-snug">
          Agentic Experience: a framework for when to make a workflow agentic.
        </p>
        <p className="portfolio-body-copy text-foreground">
          Not every step should be handed to an agent. The best candidates are multi-step, high-volume, and checkable. I test each step of a workflow against three questions to decide what the agent should do, and what it shouldn’t. Only a step that passes all three gets the agent.
        </p>
      </div>

      <section className="mt-14" aria-labelledby="agentic-steps">
        <DetailSectionHeading id="agentic-steps">The four steps</DetailSectionHeading>
        <AgenticLoop />
      </section>

      <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4">
        <PortfolioPrimaryLink to={workPath(WORK_PREVIEWS.baton)}>
          See this in practice: Baton
          <ChevronRight size={16} aria-hidden="true" className="portfolio-action-chevron" />
        </PortfolioPrimaryLink>
        <Link to={EXPERIMENTS_PATH} className="portfolio-secondary-action">
          <ChevronLeft size={16} aria-hidden="true" />
          Back to Experiments
        </Link>
      </div>
    </PortfolioDetailPage>
  );
}
