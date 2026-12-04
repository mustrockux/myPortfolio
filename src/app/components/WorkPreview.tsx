import { useId, useRef } from 'react'
import { useInView } from 'motion/react'
import type { WorkPreviewKind } from '../../data/projects'
import './work-preview.css'

const PALETTES = {
  haystack: ['#223750', '#11151f', '#48dbd4', '#a694ef'],
  synthetics: ['#123b34', '#071714', '#67e99b', '#54dce0'],
  integrations: ['#143e3b', '#091b1c', '#64e7ab', '#58b8eb'],
  baton: ['#153576', '#0a1330', '#7eabff', '#cc9aff'],
} as const

function Signal({ d, color, delay = 0 }: { d: string; color: string; delay?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={color} strokeOpacity=".27" strokeWidth="2" />
      <path className="work-preview__signal" d={d} fill="none" stroke={color}
        strokeWidth="4" strokeLinecap="round" pathLength="100" style={{ animationDelay: `${delay}s` }} />
    </>
  )
}

function Label({ x, y, children }: { x: number; y: number; children: string }) {
  return <text x={x} y={y} fill="#e6effb" fontSize="17" textAnchor="middle"
    fontFamily="var(--font-lato), sans-serif" fontWeight="700" letterSpacing="2">{children}</text>
}

function Haystack({ primary, secondary }: { primary: string; secondary: string }) {
  const nodes = [
    [105, 160], [145, 265], [211, 125], [234, 212], [233, 306],
    [310, 153], [310, 255], [393, 211],
  ]
  return (
    <>
      <g fill="none" stroke={secondary} strokeOpacity=".38" strokeWidth="2">
        <path d="M105 160 211 125 234 212 145 265 105 160 234 212 233 306 145 265M211 125 310 153 393 211 310 255 233 306M234 212 310 153M234 212 310 255" />
      </g>
      <Signal d="M105 160 234 212 310 255 393 211C476 146 511 191 549 211" color={primary} />
      <Signal d="M211 125 310 153 393 211" color={secondary} delay={0.5} />
      {nodes.map(([x, y], i) => <circle key={x + ':' + y} cx={x} cy={y} r={i === 7 ? 11 : 6} fill={i % 2 ? primary : secondary} />)}
      <circle cx="393" cy="211" r="23" fill="none" stroke={primary} strokeOpacity=".45" />
      <rect x="549" y="138" width="164" height="155" rx="17" fill="#132238" stroke={primary} strokeOpacity=".65" strokeWidth="2" />
      <g fill="none" strokeLinecap="round" strokeWidth="5">
        <path d="M578 179h67m-67 75h103" stroke="#899cba" strokeOpacity=".56" />
        <path d="M578 214h103" stroke={primary} />
      </g>
      <Label x={244} y={378}>SIGNALS &amp; CONTEXT</Label>
      <Label x={632} y={378}>INVESTIGATION</Label>
    </>
  )
}

function Synthetics({ primary, secondary }: { primary: string; secondary: string }) {
  const path = 'M107 231H194L232 194l31 65 38-118 50 105 36-42 35 27H494l39-43 44 43h117'
  return (
    <>
      <rect x="85" y="101" width="630" height="229" rx="21" fill="#0c241f" stroke={primary} strokeOpacity=".32" strokeWidth="2" />
      <path d="M108 153h583m-583 78h583m-583 55h583M183 120v187m109-187v187m109-187v187m109-187v187m109-187v187"
        stroke={primary} strokeOpacity=".13" fill="none" strokeDasharray="4 7" />
      <Signal d={path} color={secondary} />
      <Signal d="M107 231H194L232 194l31 65 38-118" color={primary} delay={0.4} />
      <g fill="#0f3228" stroke={primary} strokeWidth="2">
        <circle cx="232" cy="194" r="9" /><circle cx="533" cy="188" r="9" />
        <circle cx="668" cy="138" r="19" />
      </g>
      <path d="m660 138 5 5 11-11" fill="none" stroke={primary} strokeWidth="3" strokeLinecap="round" />
      <Label x={400} y={378}>PROBE → RESPONSE → VERIFY</Label>
    </>
  )
}

function Integrations({ primary, secondary }: { primary: string; secondary: string }) {
  return (
    <>
      {[125, 216, 307].map((y, i) => (
        <g key={y}>
          <rect x="107" y={y - 26} width="104" height="52" rx="10" fill="#102a2b" stroke={secondary} strokeOpacity=".55" />
          <circle cx="131" cy={y} r="5" fill={i === 1 ? primary : secondary} />
          <path d={`M148 ${y}h43`} stroke="#afcad6" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" />
          <Signal d={`M211 ${y}C299 ${y} 296 216 357 216`} color={i === 1 ? primary : secondary} delay={i * .3} />
        </g>
      ))}
      <Signal d="M443 216H590" color={primary} delay={0.9} />
      <rect x="357" y="173" width="86" height="86" rx="18" fill="#123834" stroke={primary} strokeWidth="2" />
      <path d="M383 209h34m-34 14h34m-17-30v43" stroke={primary} fill="none" strokeWidth="3" strokeLinecap="round" />
      <rect x="590" y="176" width="105" height="80" rx="14" fill="#123834" stroke={primary} strokeWidth="2" />
      <path d="m623 216 13 13 25-27" fill="none" stroke={primary} strokeWidth="4" strokeLinecap="round" />
      <Label x={159} y={378}>DISCOVER</Label><Label x={400} y={378}>CONNECT</Label><Label x={642} y={378}>VERIFY</Label>
    </>
  )
}

function Baton({ primary, secondary }: { primary: string; secondary: string }) {
  return (
    <>
      <rect x="80" y="99" width="422" height="237" rx="19" fill="#101e3d" stroke={primary} strokeOpacity=".4" strokeWidth="2" />
      <rect x="285" y="117" width="100" height="199" rx="9" fill={secondary} fillOpacity=".12" stroke={secondary} strokeOpacity=".43" strokeDasharray="4 6" />
      {[150, 216, 282].map((y, i) => (
        <g key={y}>
          <path d={`M109 ${y}H471`} stroke={primary} strokeOpacity=".31" strokeWidth="2" />
          <rect x={306 + i * 14} y={y - 7} width={40 - i * 4} height="14" rx="7" fill={i === 1 ? primary : secondary} />
          <circle cx={i % 2 ? 186 : 428} cy={y} r="5" fill={primary} fillOpacity=".61" />
        </g>
      ))}
      <Signal d="M348 150C440 150 453 200 551 212" color={secondary} />
      <Signal d="M329 216H551" color={primary} delay={0.27} />
      <Signal d="M365 282C440 282 457 229 551 222" color={secondary} delay={0.54} />
      <rect x="551" y="158" width="168" height="118" rx="16" fill="#17274e" stroke={primary} strokeOpacity=".8" strokeWidth="2" />
      <path d="M579 190h82m-82 26h108m-108 27h69" fill="none" stroke={primary} strokeWidth="4" strokeOpacity=".66" strokeLinecap="round" />
      <circle cx="579" cy="190" r="4" fill={secondary} />
      <Label x={288} y={378}>RELATED SIGNALS</Label><Label x={635} y={378}>SHARED CONTEXT</Label>
    </>
  )
}

const visuals = { haystack: Haystack, synthetics: Synthetics, integrations: Integrations, baton: Baton }

export function WorkPreview({ kind }: { kind: WorkPreviewKind }) {
  const id = useId()
  const ref = useRef<SVGSVGElement>(null)
  const inView = useInView(ref, { amount: 0.25 })
  const [light, dark, primary, secondary] = PALETTES[kind]
  const Visual = visuals[kind]

  return (
    <svg ref={ref} aria-hidden="true" focusable="false" viewBox="0 0 800 450"
      className={`work-preview block w-full h-full ${inView ? 'work-preview--visible' : ''}`}
      preserveAspectRatio="xMidYMid meet" data-work-preview={kind}>
      <defs>
        <radialGradient id={`${id}-background`} cx="51%" cy="48%" r="70%">
          <stop stopColor={light} /><stop offset="1" stopColor={dark} />
        </radialGradient>
        <pattern id={`${id}-grid`} width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#dcf0ff" opacity=".15" />
        </pattern>
      </defs>
      <rect width="800" height="450" fill={`url(#${id}-background)`} />
      <rect width="800" height="450" fill={`url(#${id}-grid)`} />
      <Visual primary={primary} secondary={secondary} />
    </svg>
  )
}
