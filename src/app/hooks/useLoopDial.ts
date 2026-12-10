import { useEffect, useRef, useState } from 'react';
import { animate, useMotionValue, type MotionValue } from 'motion/react';
import { usePortfolioReducedMotion } from './usePortfolioReducedMotion';

// Critically damped: an overshoot past a full turn would flash the whole progress arc.
export const LOOP_DIAL_SPRING = { type: 'spring', stiffness: 170, damping: 27 } as const;
export const LOOP_DIAL_EASE = [0.22, 1, 0.36, 1] as const;

export type LoopDialItem = { label: string; shortLabel?: string };

export type LoopDialController = {
  count: number;
  /** Unbounded step count, so wrapping past the last item keeps turning forward. */
  turn: number;
  active: number;
  loops: number;
  hasInteracted: boolean;
  angle: MotionValue<number>;
  goTo: (turn: number) => void;
  /** Updates the active item without animating the angle, for direct manipulation. */
  scrubTo: (turn: number) => void;
  next: () => void;
  previous: () => void;
  select: (index: number) => void;
};

/** Keeps the dial position; pair it with `LoopDial` and render the active item's content anywhere. */
export function useLoopDial(count: number): LoopDialController {
  const reduceMotion = usePortfolioReducedMotion();
  const [turn, setTurn] = useState(0);
  const [loops, setLoops] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const turnRef = useRef(0);
  const angle = useMotionValue(0);
  const step = 360 / count;
  const indexOf = (value: number) => ((value % count) + count) % count;
  const active = indexOf(turn);

  useEffect(() => {
    if (!loops) return;
    const timer = window.setTimeout(() => setLoops(0), 2600);
    return () => window.clearTimeout(timer);
  }, [loops]);

  const track = (nextTurn: number) => {
    setHasInteracted(true);
    if (nextTurn === turnRef.current) return;
    if (Math.floor(nextTurn / count) > Math.floor(turnRef.current / count)) setLoops((value) => value + 1);
    turnRef.current = nextTurn;
    setTurn(nextTurn);
  };

  const goTo = (nextTurn: number) => {
    track(nextTurn);
    if (reduceMotion) angle.set(nextTurn * step);
    else animate(angle, nextTurn * step, LOOP_DIAL_SPRING);
  };

  const select = (index: number) => {
    let delta = indexOf(index - active);
    if (delta > count / 2) delta -= count;
    goTo(turnRef.current + delta);
  };

  return {
    count,
    turn,
    active,
    loops,
    hasInteracted,
    angle,
    goTo,
    next: () => goTo(turnRef.current + 1),
    previous: () => goTo(turnRef.current - 1),
    select,
    scrubTo: track,
  };
}
