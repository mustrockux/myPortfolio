import type { ReactNode } from 'react';
import { motion, type Transition } from 'motion/react';
import { usePortfolioReducedMotion } from '../hooks/usePortfolioReducedMotion';

type Loop = (keyframes: Record<string, number[] | string[]>, transition?: Transition) => object;

function useLoop(): Loop {
  const reduceMotion = usePortfolioReducedMotion();
  return (keyframes, transition) => (reduceMotion
    ? {}
    : { animate: keyframes, transition: { duration: 3, ease: 'easeInOut', repeat: Infinity, ...transition } });
}

function Tile({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden="true" className="size-24 shrink-0 rounded-2xl bg-brand-accent/10 sm:size-28">
      <svg viewBox="0 0 120 120" className="size-full overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </div>
  );
}

export function EvalsGraphic() {
  const loop = useLoop();
  return (
    <Tile>
      <rect x="32" y="24" width="56" height="74" rx="7" className="fill-background stroke-foreground" strokeWidth="2" />
      <rect x="48" y="18" width="24" height="12" rx="4" className="fill-background stroke-foreground" strokeWidth="2" />
      {[44, 62, 80].map((y, index) => (
        <g key={y}>
          <rect x="41" y={y - 5} width="10" height="10" rx="2.5" className="stroke-foreground" strokeWidth="1.75" />
          <line x1="58" y1={y} x2="79" y2={y} className="stroke-foreground/40" strokeWidth="2" />
          <motion.path
            d={`M42.5 ${y} l3 3.2 l6.5 -8`}
            className="stroke-brand-accent"
            strokeWidth="2.75"
            initial={{ pathLength: 1 }}
            {...loop({ pathLength: [0, 0, 1, 1, 0] }, { duration: 4, times: [0, index * 0.15, index * 0.15 + 0.15, 0.85, 1] })}
          />
        </g>
      ))}
    </Tile>
  );
}

export function VoiceRecallGraphic() {
  const loop = useLoop();
  return (
    <Tile>
      <motion.g style={{ transformOrigin: '46px 60px' }} initial={{ rotate: -8 }} {...loop({ rotate: [-8, -3, -8] })}>
        <rect x="18" y="38" width="56" height="44" rx="7" className="fill-background stroke-foreground" strokeWidth="2" />
        <path d="M40 52 a6 6 0 1 1 8 5.6 c-1.6 .7 -2 1.6 -2 3.4" className="stroke-brand-accent" strokeWidth="2.5" />
        <circle cx="46" cy="68" r="1.6" className="fill-brand-accent" />
      </motion.g>
      {[0, 1, 2, 3, 4].map((index) => (
        <motion.rect
          key={index}
          x={82 + index * 6}
          y="48"
          width="3"
          height="24"
          rx="1.5"
          className="fill-brand-accent"
          style={{ transformOrigin: `${83.5 + index * 6}px 60px` }}
          initial={{ scaleY: [0.5, 0.9, 1, 0.7, 0.4][index] }}
          {...loop({ scaleY: [0.3, 1, 0.45, 0.85, 0.3] }, { duration: 1.6, delay: index * 0.14 })}
        />
      ))}
      <motion.path
        d="M98 26 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z"
        className="fill-brand-accent"
        style={{ transformOrigin: '98px 33px' }}
        {...loop({ scale: [0.6, 1.1, 0.6], opacity: [0.4, 1, 0.4] }, { duration: 2.4 })}
      />
    </Tile>
  );
}

export function LoopGraphic() {
  const loop = useLoop();
  return (
    <Tile>
      <circle cx="60" cy="60" r="34" className="stroke-foreground/25" strokeWidth="2" />
      <motion.circle
        cx="60"
        cy="60"
        r="34"
        className="stroke-brand-accent"
        strokeWidth="3"
        transform="rotate(-90 60 60)"
        initial={{ pathLength: 0.6 }}
        {...loop({ pathLength: [0.02, 1] }, { duration: 6, ease: 'linear' })}
      />
      {[0, 90, 180, 270].map((degrees) => {
        const radians = (degrees * Math.PI) / 180;
        return <circle key={degrees} cx={60 + 34 * Math.sin(radians)} cy={60 - 34 * Math.cos(radians)} r="5" className="fill-background stroke-foreground" strokeWidth="2" />;
      })}
      <motion.g style={{ transformOrigin: '60px 60px' }} initial={{ rotate: 216 }} {...loop({ rotate: [0, 360] }, { duration: 6, ease: 'linear' })}>
        <circle cx="60" cy="26" r="9" className="fill-brand-accent" opacity="0.2" />
        <circle cx="60" cy="26" r="4.5" className="fill-brand-accent" />
      </motion.g>
    </Tile>
  );
}

export function ShowYourWorkGraphic() {
  const loop = useLoop();
  return (
    <Tile>
      <path d="M30 34 v26 h24 M30 60 v24 h24" className="stroke-foreground/40" strokeWidth="2" />
      {[34, 60, 84].map((y, index) => (
        <rect key={y} x={index ? 54 : 22} y={y - 7} width={index ? 42 : 34} height="14" rx="7" className="fill-background stroke-foreground" strokeWidth="2" />
      ))}
      <motion.g initial={{ x: 18, y: 22 }} {...loop({ x: [0, 18, 18, 0], y: [0, 22, 48, 0] }, { duration: 5 })}>
        <circle cx="66" cy="38" r="13" className="fill-brand-accent/15 stroke-brand-accent" strokeWidth="2.5" />
        <line x1="75.5" y1="47.5" x2="84" y2="56" className="stroke-brand-accent" strokeWidth="3.5" />
      </motion.g>
    </Tile>
  );
}

export function PermissionGraphic() {
  const loop = useLoop();
  const timing = { duration: 4, times: [0, 0.35, 0.75, 1] };
  return (
    <Tile>
      <line x1="16" y1="76" x2="104" y2="76" className="stroke-foreground/30" strokeWidth="2" strokeDasharray="2 6" />
      <line x1="72" y1="56" x2="72" y2="88" className="stroke-foreground" strokeWidth="2.5" />
      <circle cx="72" cy="56" r="3" className="fill-foreground" />
      <motion.circle cx="22" cy="76" r="7" className="fill-brand-accent" initial={{ x: 38 }} {...loop({ x: [0, 38, 38, 74] }, timing)} />
      <motion.g style={{ transformOrigin: '72px 36px' }} initial={{ scale: 1, opacity: 1 }} {...loop({ scale: [0.4, 0.4, 1, 0.4], opacity: [0, 0, 1, 0] }, timing)}>
        <circle cx="72" cy="36" r="12" className="fill-background stroke-brand-accent" strokeWidth="2.5" />
        <path d="M66.5 36 l4 4 l7 -8" className="stroke-brand-accent" strokeWidth="2.75" />
      </motion.g>
    </Tile>
  );
}

export function ConfidenceGraphic() {
  const loop = useLoop();
  return (
    <Tile>
      <path d="M24 78 a36 36 0 0 1 72 0" className="stroke-foreground/25" strokeWidth="8" />
      <path d="M24 78 a36 36 0 0 1 52.5 -32" className="stroke-brand-accent" strokeWidth="8" />
      <motion.g style={{ transformOrigin: '60px 78px' }} initial={{ rotate: 28 }} {...loop({ rotate: [-60, 50, 18, 34, 28, -60] }, { duration: 5, times: [0, 0.25, 0.4, 0.55, 0.85, 1] })}>
        <line x1="60" y1="78" x2="60" y2="50" className="stroke-foreground" strokeWidth="3" />
      </motion.g>
      <circle cx="60" cy="78" r="5" className="fill-foreground" />
      <line x1="42" y1="94" x2="78" y2="94" className="stroke-foreground/40" strokeWidth="2" />
    </Tile>
  );
}
