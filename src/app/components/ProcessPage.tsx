import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LoopDial, LoopDialMessage } from './LoopDial';
import { LOOP_DIAL_EASE, useLoopDial } from '../hooks/useLoopDial';
import { DetailSectionHeading, PortfolioDetailPage } from './PortfolioDetailPage';
import { usePortfolioReducedMotion } from '../hooks/usePortfolioReducedMotion';
import { PROCESS_LABEL } from '../../seo/config';

const PROCESS_PHASES = [
  {
    title: 'Discovery & Research',
    short: 'Discovery',
    subtitle: 'Understanding the problem space',
    description: 'I start by immersing myself in the problem space through user research, competitive analysis, and stakeholder interviews. AI-assisted analysis helps me find sentiment and patterns in large datasets.',
    practices: [
      'User interviews & ethnographic research',
      'Competitive audits & benchmarking',
      'AI-enhanced data analysis',
      'Stakeholder alignment workshops',
      'Journey mapping & pain point identification',
    ],
  },
  {
    title: 'Ideation & Synthesis',
    short: 'Ideation',
    subtitle: 'Collaborative problem-solving',
    description: 'Through design studios and collaborative workshops, I bring cross-functional teams together to generate and refine ideas. AI helps with rapid prototyping and exploring design variations.',
    practices: [
      'Design studios & brainstorming sessions',
      'AI-generated design explorations',
      'Collaborative workshopping',
      'Rapid concept sketching',
      'Design system integration',
    ],
  },
  {
    title: 'Design & Prototype',
    short: 'Design',
    subtitle: 'Crafting the experience',
    description: 'I create high-fidelity designs and interactive prototypes that bring ideas to life. Modern tools and AI design assistants help keep the work consistent while I explore creative solutions.',
    practices: [
      'High-fidelity UI design',
      'Interactive prototyping',
      'Design system development',
      'AI-assisted component generation',
      'Accessibility & inclusive design',
    ],
  },
  {
    title: 'Test & Iterate',
    short: 'Test',
    subtitle: 'Validating with users',
    description: "Small releases and continuous feedback loops make sure we're building the right thing. AI helps analyze behavior patterns and spot friction before it reaches users.",
    practices: [
      'Usability testing & A/B testing',
      'Early access programs',
      'AI-powered analytics & insights',
      'Iterative refinement',
      'Cross-functional collaboration',
    ],
  },
];

const TOOL_CATEGORIES = [
  { category: 'Methodologies', tools: ['Design Thinking', 'Product Development', 'User-Centered Design', 'MCP Protocol', 'Data Analysis'] },
  { category: 'Skills', tools: ['User Research', 'Visual Design', 'Interaction Design', 'Facilitation', 'Prototyping'] },
  { category: 'People Skills', tools: ['Empathy', 'Communication', 'Collaboration', 'Mentorship', 'Stakeholder Management'] },
  { category: 'AI Tools', tools: ['LLMs', 'Vibe Design', 'Deep Research & Synthesis', 'Agents & Automation', 'Prompting & Evaluation'] },
];

const PHASE_ITEMS = PROCESS_PHASES.map(({ title, short }) => ({ label: title, shortLabel: short }));

function ProcessLoop() {
  const reduceMotion = usePortfolioReducedMotion();
  const dial = useLoopDial(PROCESS_PHASES.length);
  const { active } = dial;
  const phase = PROCESS_PHASES[active];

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
        <LoopDial dial={dial} items={PHASE_ITEMS} label="Process phases" idPrefix="process" panelId="process-phase-panel" />
        <LoopDialMessage dial={dial}>And around again. Iterating is the process.</LoopDialMessage>
      </div>

      <div id="process-phase-panel" role="tabpanel" aria-labelledby={`process-tab-${active}`} className="lg:col-span-6 lg:min-h-[36rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} {...panelMotion}>
            <h3 className="portfolio-display-heading portfolio-display-heading--ink">{phase.title}</h3>
            <p className="portfolio-body-copy text-foreground/75">{phase.subtitle}</p>
            <p className="portfolio-body-copy mt-5 text-foreground">{phase.description}</p>
            <ul className="mt-5 grid gap-x-8 gap-y-1 sm:grid-cols-2">
              {phase.practices.map((practice) => (
                <li key={practice} className="portfolio-body-copy flex gap-3 text-foreground before:mt-[0.7em] before:size-1.5 before:shrink-0 before:rounded-full before:bg-brand-accent before:content-['']">
                  {practice}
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
            {active === PROCESS_PHASES.length - 1 ? 'Start again' : 'Next'}
            <ChevronRight size={16} aria-hidden="true" className="portfolio-action-chevron" />
          </button>
        </div>
      </div>
    </div>
  );
}

function ToolBelt() {
  const reduceMotion = usePortfolioReducedMotion();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { tools } = TOOL_CATEGORIES[active];

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = TOOL_CATEGORIES.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    const next = targets[event.key];
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Tool belt categories" className="flex flex-wrap gap-2">
        {TOOL_CATEGORIES.map(({ category }, index) => {
          const selected = index === active;
          return (
            <button
              key={category}
              ref={(node) => { tabRefs.current[index] = node; }}
              type="button"
              role="tab"
              id={`process-tool-tab-${index}`}
              aria-selected={selected}
              aria-controls="process-tool-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={onKeyDown}
              className={`min-h-11 rounded-full border px-4 text-xs font-black uppercase tracking-[0.1em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent-readable ${selected
                ? 'border-foreground bg-foreground text-background'
                : 'border-border text-foreground hover:border-brand-accent-readable hover:text-brand-accent-readable'}`}
              style={{ fontFamily: 'var(--font-lato)' }}
            >
              {category}
            </button>
          );
        })}
      </div>
      <ul id="process-tool-panel" role="tabpanel" aria-labelledby={`process-tool-tab-${active}`} className="mt-6 flex min-h-[6.5rem] flex-wrap content-start gap-2">
        {tools.map((tool, index) => (
          <motion.li
            key={`${active}-${tool}`}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.9, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.3, delay: index * 0.04, ease: LOOP_DIAL_EASE }}
            className="portfolio-body-copy rounded-full bg-brand-accent/10 px-4 py-1.5 text-foreground"
          >
            {tool}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export function ProcessPage() {
  return (
    <PortfolioDetailPage
      id="process"
      label={PROCESS_LABEL}
      labelClassName="portfolio-section-heading"
      title="Building with Clarity and Purpose"
      displayTitle
      divider={false}
    >
      <div className="space-y-6">
        <p className="portfolio-body-copy text-foreground">
          I help teams understand the people who use complex technical products. I bring research, systems thinking, and AI-assisted analysis together to make problems clearer and design responsibly.
        </p>
        <p className="portfolio-body-copy text-foreground">
          Every feature I design is measured by its impact, its clarity, and its respect for the people using it. Whether I'm working on observability, developer experience, or AI-assisted workflows, my aim is the same: create tools that make difficult work feel supported, intuitive, and meaningful.
        </p>
      </div>

      <section className="mt-14" aria-labelledby="process-phases">
        <DetailSectionHeading id="process-phases">How I work</DetailSectionHeading>
        <ProcessLoop />
      </section>

      <section className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-x-16">
        <div className="lg:col-span-5" aria-labelledby="process-ai" role="group">
          <DetailSectionHeading id="process-ai">AI-augmented design</DetailSectionHeading>
          <p className="portfolio-body-copy text-foreground">
            Throughout my process, I treat AI as a collaborative partner. From research to release, I use AI tools to augment creative problem-solving, not replace it, so every decision is backed by both data and human insight. It helps me work faster, explore deeper, and make more informed decisions while keeping the work grounded in the people it serves.
          </p>
        </div>
        <div className="lg:col-span-7" aria-labelledby="process-tools" role="group">
          <h2
            id="process-tools"
            className="mb-3 text-[11px] font-bold uppercase tracking-[0.1em] text-foreground/60"
            style={{ fontFamily: 'var(--font-lato)' }}
          >
            Tool belt
          </h2>
          <ToolBelt />
        </div>
      </section>
    </PortfolioDetailPage>
  );
}
