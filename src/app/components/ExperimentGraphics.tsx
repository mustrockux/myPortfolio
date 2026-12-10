import { useId, type ReactNode } from 'react';
import { motion, type Transition } from 'motion/react';
import { usePortfolioReducedMotion } from '../hooks/usePortfolioReducedMotion';

// Same palettes and frame as the animated Work thumbnails in `WorkPreview`.
const PALETTES = {
  haystack: ['#223750', '#11151f', '#48dbd4', '#a694ef'],
  synthetics: ['#123b34', '#071714', '#67e99b', '#54dce0'],
  integrations: ['#143e3b', '#091b1c', '#64e7ab', '#58b8eb'],
  baton: ['#2b1939', '#100e1a', '#e67ce4', '#80a5ff'],
} as const;
const INK = '#e6effb';

type Loop = (keyframes: Record<string, number[] | string[]>, transition?: Transition) => object;

function useLoop(): Loop {
  const reduceMotion = usePortfolioReducedMotion();
  return (keyframes, transition) => (reduceMotion
    ? {}
    : { animate: keyframes, transition: { duration: 3, ease: 'easeInOut', repeat: Infinity, ...transition } });
}

function Tile({ palette, children }: { palette: keyof typeof PALETTES; children: ReactNode }) {
  const id = useId();
  const [light, dark] = PALETTES[palette];
  return (
    <div aria-hidden="true" className="size-24 shrink-0 overflow-hidden rounded-lg sm:size-28">
      <svg viewBox="0 0 120 120" className="block size-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <radialGradient id={`${id}-bg`} cx="51%" cy="48%" r="70%">
            <stop stopColor={light} /><stop offset="1" stopColor={dark} />
          </radialGradient>
          <pattern id={`${id}-grid`} width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r=".6" fill="#dcf0ff" opacity=".18" />
          </pattern>
        </defs>
        <rect width="120" height="120" fill={`url(#${id}-bg)`} />
        <rect width="120" height="120" fill={`url(#${id}-grid)`} />
        {children}
      </svg>
    </div>
  );
}

export function EvalsGraphic() {
  const loop = useLoop();
  const [, , primary, secondary] = PALETTES.haystack;
  return (
    <Tile palette="haystack">
      <rect x="32" y="26" width="56" height="70" rx="8" fill="#132238" stroke={primary} strokeOpacity=".65" strokeWidth="1.75" />
      <rect x="49" y="21" width="22" height="10" rx="4" fill="#132238" stroke={secondary} strokeWidth="1.75" />
      {[46, 62, 78].map((y, index) => (
        <g key={y}>
          <rect x="40" y={y - 5} width="10" height="10" rx="2.5" stroke={INK} strokeOpacity=".5" strokeWidth="1.5" />
          <line x1="57" y1={y} x2="79" y2={y} stroke="#899cba" strokeOpacity=".56" strokeWidth="3" />
          <motion.path
            d={`M41.5 ${y} l3 3.2 l6.5 -8`}
            stroke={primary}
            strokeWidth="2.75"
            initial={{ pathLength: 1 }}
            {...loop({ pathLength: [0, 0, 1, 1, 0] }, { duration: 4, times: [0, index * 0.15, index * 0.15 + 0.15, 0.85, 1] })}
          />
        </g>
      ))}
    </Tile>
  );
}

/** The agent face from the Baton thumbnail, studying out loud. */
export function VoiceRecallGraphic() {
  const loop = useLoop();
  const [, , primary, secondary] = PALETTES.baton;
  return (
    <Tile palette="baton">
      <motion.g initial={{ y: 0 }} {...loop({ y: [0, -3, 0] }, { duration: 2.4 })}>
        <circle cx="42" cy="66" r="25" fill="#181422" stroke={primary} strokeWidth="1.75" strokeOpacity=".4" />
        <circle cx="42" cy="66" r="16" fill={primary} fillOpacity=".19" stroke={primary} strokeWidth="1.75" />
        <motion.path
          d="M36 67h1m10 0h1"
          stroke={primary}
          strokeWidth="4"
          style={{ originX: '42px', originY: '67px', transformBox: 'view-box' }}
          {...loop({ scaleY: [1, 1, 0.15, 1, 1] }, { duration: 3.6, times: [0, 0.46, 0.5, 0.54, 1] })}
        />
        <path d="M30 42 l-4 -7 m28 7 l4 -7" stroke={primary} strokeOpacity=".7" strokeWidth="1.75" />
        <circle cx="26" cy="35" r="2" fill={secondary} /><circle cx="58" cy="35" r="2" fill={secondary} />
      </motion.g>
      <path d="M72 38 h30 a6 6 0 0 1 6 6 v18 a6 6 0 0 1 -6 6 h-20 l-8 7 v-7 a6 6 0 0 1 -6 -6 v-18 a6 6 0 0 1 6 -6z" fill="#181422" stroke={secondary} strokeOpacity=".7" strokeWidth="1.5" />
      {[0, 1, 2, 3, 4].map((index) => (
        <motion.rect
          key={index}
          x={76 + index * 5.5}
          y="45"
          width="2.8"
          height="16"
          rx="1.4"
          fill={index % 2 ? secondary : primary}
          style={{ originX: `${77.4 + index * 5.5}px`, originY: '53px', transformBox: 'view-box' }}
          initial={{ scaleY: [0.5, 0.9, 1, 0.7, 0.4][index] }}
          {...loop({ scaleY: [0.3, 1, 0.45, 0.85, 0.3] }, { duration: 1.6, delay: index * 0.14 })}
        />
      ))}
      <rect x="70" y="84" width="34" height="20" rx="4" fill="#181422" stroke={primary} strokeOpacity=".55" strokeWidth="1.5" transform="rotate(-6 87 94)" />
      <path d="M78 92h18m-18 5h11" stroke={INK} strokeOpacity=".5" strokeWidth="1.75" transform="rotate(-6 87 94)" />
    </Tile>
  );
}

export function LoopGraphic() {
  const loop = useLoop();
  const [, , primary, secondary] = PALETTES.baton;
  return (
    <Tile palette="baton">
      <circle cx="60" cy="60" r="34" stroke={secondary} strokeOpacity=".3" strokeWidth="2" />
      <motion.circle
        cx="60"
        cy="60"
        r="34"
        stroke={primary}
        strokeWidth="3"
        transform="rotate(-90 60 60)"
        initial={{ pathLength: 0.6 }}
        {...loop({ pathLength: [0.02, 1] }, { duration: 6, ease: 'linear' })}
      />
      {[0, 90, 180, 270].map((degrees) => {
        const radians = (degrees * Math.PI) / 180;
        return <circle key={degrees} cx={60 + 34 * Math.sin(radians)} cy={60 - 34 * Math.cos(radians)} r="5" fill="#181422" stroke={secondary} strokeWidth="1.75" />;
      })}
      <motion.g style={{ originX: '60px', originY: '60px', transformBox: 'view-box' }} initial={{ rotate: 216 }} {...loop({ rotate: [0, 360] }, { duration: 6, ease: 'linear' })}>
        <circle cx="60" cy="26" r="9" fill={primary} opacity=".3" />
        <circle cx="60" cy="26" r="4.5" fill={primary} />
      </motion.g>
    </Tile>
  );
}

export function ShowYourWorkGraphic() {
  const loop = useLoop();
  const [, , primary, secondary] = PALETTES.synthetics;
  return (
    <Tile palette="synthetics">
      <path d="M30 34 v26 h24 M30 60 v24 h24" stroke={primary} strokeOpacity=".35" strokeWidth="2" />
      {[34, 60, 84].map((y, index) => (
        <rect key={y} x={index ? 54 : 20} y={y - 7} width={index ? 42 : 36} height="14" rx="7" fill="#0f3228" stroke={index === 1 ? secondary : primary} strokeOpacity=".8" strokeWidth="1.75" />
      ))}
      <motion.g initial={{ x: 18, y: 22 }} {...loop({ x: [0, 18, 18, 0], y: [0, 22, 48, 0] }, { duration: 5 })}>
        <circle cx="66" cy="38" r="13" fill={primary} fillOpacity=".12" stroke={primary} strokeWidth="2.25" />
        <line x1="75.5" y1="47.5" x2="84" y2="56" stroke={primary} strokeWidth="3.5" />
      </motion.g>
    </Tile>
  );
}

export function PermissionGraphic() {
  const loop = useLoop();
  const [, , primary, secondary] = PALETTES.integrations;
  const timing = { duration: 4, times: [0, 0.35, 0.75, 1] };
  return (
    <Tile palette="integrations">
      <line x1="14" y1="76" x2="106" y2="76" stroke={secondary} strokeOpacity=".45" strokeWidth="2" strokeDasharray="2 6" />
      <line x1="72" y1="58" x2="72" y2="90" stroke={INK} strokeOpacity=".7" strokeWidth="2.5" />
      <circle cx="72" cy="58" r="3" fill={INK} fillOpacity=".7" />
      <motion.circle cx="22" cy="76" r="7" fill={secondary} initial={{ x: 38 }} {...loop({ x: [0, 38, 38, 74] }, timing)} />
      <motion.g style={{ originX: '72px', originY: '36px', transformBox: 'view-box' }} initial={{ scale: 1, opacity: 1 }} {...loop({ scale: [0.4, 0.4, 1, 0.4], opacity: [0, 0, 1, 0] }, timing)}>
        <circle cx="72" cy="36" r="12" fill="#123834" stroke={primary} strokeWidth="2" />
        <path d="M66.5 36 l4 4 l7 -8" stroke={primary} strokeWidth="2.75" />
      </motion.g>
    </Tile>
  );
}

export function ConfidenceGraphic() {
  const loop = useLoop();
  const [, , primary, secondary] = PALETTES.haystack;
  return (
    <Tile palette="haystack">
      <path d="M24 78 a36 36 0 0 1 72 0" stroke={secondary} strokeOpacity=".25" strokeWidth="8" />
      <path d="M24 78 a36 36 0 0 1 52.5 -32" stroke={primary} strokeWidth="8" />
      <motion.g style={{ originX: '60px', originY: '78px', transformBox: 'view-box' }} initial={{ rotate: 28 }} {...loop({ rotate: [-60, 50, 18, 34, 28, -60] }, { duration: 5, times: [0, 0.25, 0.4, 0.55, 0.85, 1] })}>
        <line x1="60" y1="78" x2="60" y2="50" stroke={INK} strokeWidth="3" />
      </motion.g>
      <circle cx="60" cy="78" r="5" fill={INK} />
      <line x1="42" y1="94" x2="78" y2="94" stroke="#899cba" strokeOpacity=".56" strokeWidth="3" />
    </Tile>
  );
}
