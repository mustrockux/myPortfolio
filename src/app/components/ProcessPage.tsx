import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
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

const PHASES = PROCESS_PHASES.length;
const STEP = 360 / PHASES;
// SVG user units; the ring scales with its container.
const SIZE = 440;
const CENTER = SIZE / 2;
const RADIUS = 192;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const phaseOf = (turn: number) => ((turn % PHASES) + PHASES) % PHASES;
const wrapDegrees = (degrees: number) => ((degrees + 540) % 360) - 180;
const nodePosition = (index: number) => {
  const radians = (index * STEP * Math.PI) / 180;
  return { x: CENTER + RADIUS * Math.sin(radians), y: CENTER - RADIUS * Math.cos(radians) };
};
const LABEL_PLACEMENT = [
  'bottom-full left-1/2 mb-3 -translate-x-1/2 text-center',
  'left-full top-1/2 ml-3 -translate-y-1/2 text-left',
  'left-1/2 top-full mt-3 -translate-x-1/2 text-center',
  'right-full top-1/2 mr-3 -translate-y-1/2 text-right',
];

function ProcessLoop() {
  const reduceMotion = usePortfolioReducedMotion();
  const [turn, setTurn] = useState(0);
  const [loops, setLoops] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const turnRef = useRef(0);
  const angle = useMotionValue(0);
  const arc = useTransform(angle, (degrees) => {
    const progress = (((degrees % 360) + 360) % 360) / 360;
    return progress === 0 ? 0.0001 : progress;
  });
  const ringRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const drag = useRef<{ last: number; x: number; y: number; moved: boolean } | null>(null);
  const active = phaseOf(turn);
  const phase = PROCESS_PHASES[active];

  useEffect(() => {
    if (!loops) return;
    const timer = window.setTimeout(() => setLoops(0), 2600);
    return () => window.clearTimeout(timer);
  }, [loops]);

  const track = (nextTurn: number) => {
    if (nextTurn === turnRef.current) return;
    if (Math.floor(nextTurn / PHASES) > Math.floor(turnRef.current / PHASES)) setLoops((count) => count + 1);
    turnRef.current = nextTurn;
    setTurn(nextTurn);
  };

  const goTo = (nextTurn: number, focus = false) => {
    setHasInteracted(true);
    track(nextTurn);
    const target = nextTurn * STEP;
    if (reduceMotion) angle.set(target);
    else animate(angle, target, { type: 'spring', stiffness: 170, damping: 21 });
    if (focus) tabRefs.current[phaseOf(nextTurn)]?.focus();
  };

  const select = (index: number) => {
    let delta = (index - active + PHASES) % PHASES;
    if (delta > PHASES / 2) delta -= PHASES;
    goTo(turn + delta);
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const moves: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (event.key in moves) {
      event.preventDefault();
      goTo(turn + moves[event.key], true);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const target = event.key === 'Home' ? 0 : PHASES - 1;
      goTo(turn + (target - active), true);
    }
  };

  const pointerAngle = (event: ReactPointerEvent) => {
    const box = ringRef.current!.getBoundingClientRect();
    const x = event.clientX - (box.left + box.width / 2);
    const y = event.clientY - (box.top + box.height / 2);
    return (Math.atan2(x, -y) * 180) / Math.PI;
  };

  const onRingDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const box = ringRef.current!.getBoundingClientRect();
    const scale = box.width / SIZE;
    const distance = Math.hypot(event.clientX - (box.left + box.width / 2), event.clientY - (box.top + box.height / 2));
    if (distance < (RADIUS - 44) * scale || distance > (RADIUS + 44) * scale) return;
    drag.current = { last: pointerAngle(event), x: event.clientX, y: event.clientY, moved: false };
  };

  const onRingMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current) return;
    const pointer = pointerAngle(event);
    if (!current.moved) {
      // Below this distance the press stays a click on the phase button.
      if (Math.hypot(event.clientX - current.x, event.clientY - current.y) < 6) return;
      current.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setHasInteracted(true);
      angle.stop();
      angle.set(angle.get() + wrapDegrees(pointer - angle.get()));
    } else {
      angle.set(angle.get() + wrapDegrees(pointer - current.last));
    }
    current.last = pointer;
    track(Math.round(angle.get() / STEP));
  };

  const onRingUp = () => {
    const current = drag.current;
    drag.current = null;
    if (current?.moved) goTo(Math.round(angle.get() / STEP));
  };

  const panelMotion = reduceMotion
    ? { initial: false as const, animate: { opacity: 1 }, exit: { opacity: 0, transition: { duration: 0 } } }
    : {
      initial: { opacity: 0, y: 10, filter: 'blur(6px)' },
      animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.35, ease: EASE_OUT } },
      exit: { opacity: 0, y: -8, filter: 'blur(6px)', transition: { duration: 0.18 } },
    };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-x-16">
      <div className="lg:col-span-6">
        <div className="mx-auto w-full max-w-[36rem] px-[4.25rem] py-12 sm:px-20">
          <div
            ref={ringRef}
            className="relative aspect-square w-full select-none"
            onPointerDown={onRingDown}
            onPointerMove={onRingMove}
            onPointerUp={onRingUp}
            onPointerCancel={onRingUp}
          >
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
              <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" className="stroke-border" strokeWidth={1.5} />
              <motion.circle
                cx={CENTER}
                cy={CENTER}
                r={RADIUS}
                fill="none"
                className="stroke-brand-accent"
                strokeWidth={3}
                strokeLinecap="round"
                transform={`rotate(-90 ${CENTER} ${CENTER})`}
                style={{ pathLength: arc }}
              />
              <motion.g style={{ rotate: angle, transformOrigin: `${CENTER}px ${CENTER}px`, transformBox: 'view-box' }}>
                <circle cx={CENTER} cy={CENTER - RADIUS} r={22} className="fill-brand-accent" opacity={0.18} />
                <circle cx={CENTER} cy={CENTER - RADIUS} r={9} className="fill-brand-accent" />
              </motion.g>
              <circle
                cx={CENTER}
                cy={CENTER}
                r={RADIUS}
                fill="none"
                stroke="transparent"
                strokeWidth={56}
                pointerEvents="stroke"
                className="cursor-grab touch-none active:cursor-grabbing"
              />
            </svg>

            <div role="tablist" aria-label="Process phases" aria-orientation="horizontal" className="absolute inset-0">
              {PROCESS_PHASES.map((item, index) => {
                const { x, y } = nodePosition(index);
                const selected = index === active;
                return (
                  <button
                    key={item.title}
                    ref={(node) => { tabRefs.current[index] = node; }}
                    type="button"
                    role="tab"
                    id={`process-tab-${index}`}
                    aria-selected={selected}
                    aria-controls="process-phase-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(index)}
                    onKeyDown={onTabKeyDown}
                    className="group absolute flex size-11 touch-none -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent-readable"
                    style={{ left: `${(x / SIZE) * 100}%`, top: `${(y / SIZE) * 100}%` }}
                  >
                    <span
                      className={`flex size-9 items-center justify-center rounded-full border text-xs font-black tracking-[0.04em] transition-colors duration-200 ${selected
                        ? 'border-brand-accent-readable bg-brand-accent-readable text-white'
                        : 'border-border bg-background text-foreground group-hover:border-brand-accent-readable group-hover:text-brand-accent-readable'}`}
                      style={{ fontFamily: 'var(--font-lato)' }}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`pointer-events-none absolute w-max max-w-[6.5rem] text-[11px] font-bold uppercase leading-snug tracking-[0.1em] transition-colors duration-200 sm:max-w-[7.5rem] ${LABEL_PLACEMENT[index]} ${selected ? 'text-brand-accent-readable' : 'text-foreground/70 group-hover:text-foreground'}`}
                      style={{ fontFamily: 'var(--font-lato)' }}
                    >
                      <span className="sm:hidden">{item.short}</span>
                      <span className="hidden sm:inline">{item.title}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pointer-events-none absolute inset-[24%] flex flex-col items-center justify-center text-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={active}
                  {...panelMotion}
                  className="portfolio-display-heading !text-[clamp(3.25rem,9vw,6rem)] !leading-none tabular-nums"
                >
                  {String(active + 1).padStart(2, '0')}
                </motion.p>
              </AnimatePresence>
              <p className="portfolio-h4 mt-2">of {String(PHASES).padStart(2, '0')}</p>
              <p className={`portfolio-h4 mt-3 !text-[11px] transition-opacity duration-300 ${hasInteracted ? 'opacity-0' : 'opacity-100'}`}>
                Drag the dot
              </p>
            </div>
          </div>
        </div>
        <p aria-live="polite" className="flex h-6 items-center justify-center gap-2 text-sm font-bold text-brand-accent-readable" style={{ fontFamily: 'var(--font-lato)' }}>
          <AnimatePresence>
            {loops > 0 && (
              <motion.span
                key={loops}
                className="inline-flex items-center gap-2"
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.3 } }}
              >
                <RotateCw size={14} aria-hidden="true" />
                And around again. Iterating is the process.
              </motion.span>
            )}
          </AnimatePresence>
        </p>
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
          <button type="button" onClick={() => goTo(turn - 1)} className="portfolio-secondary-action">
            <ChevronLeft size={16} aria-hidden="true" />
            Previous
          </button>
          <button type="button" onClick={() => goTo(turn + 1)} className="portfolio-secondary-action">
            {active === PHASES - 1 ? 'Start again' : 'Next'}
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
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + TOOL_CATEGORIES.length) % TOOL_CATEGORIES.length;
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
            transition={reduceMotion ? { duration: 0 } : { duration: 0.3, delay: index * 0.04, ease: EASE_OUT }}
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

      <section className="mt-14 grid gap-12 border-t border-border pt-10 lg:grid-cols-12 lg:gap-x-16">
        <div className="lg:col-span-5" aria-labelledby="process-ai" role="group">
          <h2 id="process-ai" className="portfolio-section-heading mb-4">AI-augmented design</h2>
          <p className="portfolio-body-copy text-foreground">
            Throughout my process, I treat AI as a collaborative partner. From research to release, I use AI tools to augment creative problem-solving, not replace it, so every decision is backed by both data and human insight. It helps me work faster, explore deeper, and make more informed decisions while keeping the work grounded in the people it serves.
          </p>
        </div>
        <div className="lg:col-span-7" aria-labelledby="process-tools" role="group">
          <h2 id="process-tools" className="portfolio-section-heading mb-4">Tool belt</h2>
          <ToolBelt />
        </div>
      </section>
    </PortfolioDetailPage>
  );
}
