import { useRef, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, useTransform } from 'motion/react';
import { RotateCw } from 'lucide-react';
import { usePortfolioReducedMotion } from '../hooks/usePortfolioReducedMotion';
import { LOOP_DIAL_EASE, type LoopDialController, type LoopDialItem } from '../hooks/useLoopDial';

// SVG user units; the ring scales with its container.
const SIZE = 440;
const CENTER = SIZE / 2;
const RADIUS = 192;
const GRAB_BAND = 44;
const DRAG_THRESHOLD = 6;

const wrapDegrees = (degrees: number) => ((((degrees + 180) % 360) + 360) % 360) - 180;
const pad = (value: number) => String(value).padStart(2, '0');

const LABEL_PLACEMENT = [
  'bottom-full left-1/2 mb-3 -translate-x-1/2 text-center',
  'left-full top-1/2 ml-3 -translate-y-1/2 text-left',
  'left-1/2 top-full mt-3 -translate-x-1/2 text-center',
  'right-full top-1/2 mr-3 -translate-y-1/2 text-right',
];

type LoopDialProps = {
  dial: LoopDialController;
  items: LoopDialItem[];
  /** Accessible name for the tab list. */
  label: string;
  /** Prefix for tab ids (`${idPrefix}-tab-${index}`). */
  idPrefix: string;
  /** Id of the element that shows the active item. */
  panelId: string;
  hint?: string;
};

export function LoopDial({ dial, items, label, idPrefix, panelId, hint = 'Drag the dot' }: LoopDialProps) {
  const reduceMotion = usePortfolioReducedMotion();
  const { angle, active, count } = dial;
  const step = 360 / count;
  const arc = useTransform(angle, (degrees) => {
    const progress = (((degrees % 360) + 360) % 360) / 360;
    return progress === 0 ? 0.0001 : progress;
  });
  const ringRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const drag = useRef<{ last: number; x: number; y: number; moved: boolean } | null>(null);

  const moveFocus = (nextTurn: number) => {
    dial.goTo(nextTurn);
    tabRefs.current[((nextTurn % count) + count) % count]?.focus();
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const moves: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (event.key in moves) {
      event.preventDefault();
      moveFocus(dial.turn + moves[event.key]);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      moveFocus(dial.turn + ((event.key === 'Home' ? 0 : count - 1) - active));
    }
  };

  const center = () => {
    const box = ringRef.current!.getBoundingClientRect();
    return { x: box.left + box.width / 2, y: box.top + box.height / 2, scale: box.width / SIZE };
  };

  const pointerAngle = (event: ReactPointerEvent) => {
    const { x, y } = center();
    return (Math.atan2(event.clientX - x, -(event.clientY - y)) * 180) / Math.PI;
  };

  const onRingDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const { x, y, scale } = center();
    const distance = Math.hypot(event.clientX - x, event.clientY - y);
    if (distance < (RADIUS - GRAB_BAND) * scale || distance > (RADIUS + GRAB_BAND) * scale) return;
    drag.current = { last: pointerAngle(event), x: event.clientX, y: event.clientY, moved: false };
  };

  const onRingMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current) return;
    const pointer = pointerAngle(event);
    if (!current.moved) {
      // Below this distance the press stays a click on the item button.
      if (Math.hypot(event.clientX - current.x, event.clientY - current.y) < DRAG_THRESHOLD) return;
      current.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      angle.stop();
      angle.set(angle.get() + wrapDegrees(pointer - angle.get()));
    } else {
      angle.set(angle.get() + wrapDegrees(pointer - current.last));
    }
    current.last = pointer;
    dial.scrubTo(Math.round(angle.get() / step));
  };

  const onRingUp = () => {
    const current = drag.current;
    drag.current = null;
    if (current?.moved) dial.goTo(Math.round(angle.get() / step));
  };

  const numberMotion = reduceMotion
    ? { initial: false as const, animate: { opacity: 1 }, exit: { opacity: 0, transition: { duration: 0 } } }
    : {
      initial: { opacity: 0, y: 10, filter: 'blur(6px)' },
      animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.35, ease: LOOP_DIAL_EASE } },
      exit: { opacity: 0, y: -8, filter: 'blur(6px)', transition: { duration: 0.18 } },
    };

  return (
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
            strokeWidth={GRAB_BAND + 12}
            pointerEvents="stroke"
            className="cursor-grab touch-none active:cursor-grabbing"
          />
        </svg>

        <div role="tablist" aria-label={label} aria-orientation="horizontal" className="pointer-events-none absolute inset-0">
          {items.map((item, index) => {
            const radians = (index * step * Math.PI) / 180;
            const x = CENTER + RADIUS * Math.sin(radians);
            const y = CENTER - RADIUS * Math.cos(radians);
            const selected = index === active;
            return (
              <button
                key={item.label}
                ref={(node) => { tabRefs.current[index] = node; }}
                type="button"
                role="tab"
                id={`${idPrefix}-tab-${index}`}
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => dial.select(index)}
                onKeyDown={onTabKeyDown}
                className="group pointer-events-auto absolute flex size-11 touch-none -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent-readable"
                style={{ left: `${(x / SIZE) * 100}%`, top: `${(y / SIZE) * 100}%` }}
              >
                <span
                  className={`flex size-9 items-center justify-center rounded-full border text-xs font-black tracking-[0.04em] transition-colors duration-200 ${selected
                    ? 'border-brand-accent-readable bg-brand-accent-readable text-white'
                    : 'border-border bg-background text-foreground group-hover:border-brand-accent-readable group-hover:text-brand-accent-readable'}`}
                  style={{ fontFamily: 'var(--font-lato)' }}
                >
                  {pad(index + 1)}
                </span>
                <span
                  className={`pointer-events-none absolute w-max max-w-[6.5rem] text-[11px] font-bold uppercase leading-snug tracking-[0.1em] transition-colors duration-200 sm:max-w-[7.5rem] ${LABEL_PLACEMENT[Math.round((index * step) / 90) % 4]} ${selected ? 'text-brand-accent-readable' : 'text-foreground/70 group-hover:text-foreground'}`}
                  style={{ fontFamily: 'var(--font-lato)' }}
                >
                  <span className="sm:hidden">{item.shortLabel ?? item.label}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="pointer-events-none absolute inset-[24%] flex flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={active}
              {...numberMotion}
              className="portfolio-display-heading !text-[clamp(3.25rem,9vw,6rem)] !leading-none tabular-nums"
            >
              {pad(active + 1)}
            </motion.p>
          </AnimatePresence>
          <p className="portfolio-h4 mt-2">of {pad(count)}</p>
          {hint && (
            <p className={`portfolio-h4 mt-3 !text-[11px] transition-opacity duration-300 ${dial.hasInteracted ? 'opacity-0' : 'opacity-100'}`}>
              {hint}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/** Announces each completed lap; keep it near the dial. */
export function LoopDialMessage({ dial, children }: { dial: LoopDialController; children: ReactNode }) {
  const reduceMotion = usePortfolioReducedMotion();
  return (
    <p aria-live="polite" className="flex h-6 items-center justify-center gap-2 text-sm font-bold text-brand-accent-readable" style={{ fontFamily: 'var(--font-lato)' }}>
      <AnimatePresence>
        {dial.loops > 0 && (
          <motion.span
            key={dial.loops}
            className="inline-flex items-center gap-2"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.3 } }}
          >
            <RotateCw size={14} aria-hidden="true" />
            {children}
          </motion.span>
        )}
      </AnimatePresence>
    </p>
  );
}
