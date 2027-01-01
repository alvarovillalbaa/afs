import { afsPathGroups } from "@/lib/afs-content"
import styles from "./layer-diagram.module.css"

// The same projection is used for the etched grid, circuit traces and folder.
const projection = "matrix(1 .5 -1 .5 0 0)"
const surface = "M-205 -7 -14 -102.5 Q0 -109.5 14 -102.5 L205 -7 Q219 0 205 7 L14 102.5 Q0 109.5 -14 102.5 L-205 7 Q-219 0 -205 -7Z"
const edge = "M-212 0 Q-212 3.5 -205 7 L-14 102.5 Q0 109.5 14 102.5 L205 7 Q212 3.5 212 0"
const folder = "M-48 -29 Q-48 -36 -41 -36 H-13 L-2 -26 H40 Q48 -26 48 -18 V30 Q48 37 41 37 H-41 Q-48 37 -48 30Z"

function DrawingTools() {
  return (
    <defs>
      <linearGradient id="glass" x2="0.35" y2="1">
        <stop stopColor="#0d0e10" />
        <stop offset=".58" stopColor="#181a1d" />
        <stop offset="1" stopColor="#37393b" />
      </linearGradient>
      <linearGradient id="amber" x1="0" y1="0" x2=".95" y2=".8">
        <stop stopColor="#ff9554" />
        <stop offset=".26" stopColor="#f85812" />
        <stop offset=".67" stopColor="#c03202" />
        <stop offset="1" stopColor="#ff7330" />
      </linearGradient>
      <linearGradient id="bevel">
        <stop stopColor="#ccc" />
        <stop offset=".03" stopColor="#616266" />
        <stop offset=".3" stopColor="#2d2e31" />
        <stop offset=".48" stopColor="#636569" />
        <stop offset=".505" stopColor="#afaeb0" />
        <stop offset=".53" stopColor="#333335" />
        <stop offset=".76" stopColor="#16171a" />
        <stop offset=".97" stopColor="#45464a" />
        <stop offset="1" stopColor="#aaa" />
      </linearGradient>
      <linearGradient id="ember">
        <stop stopColor="#ffd398" />
        <stop offset=".04" stopColor="#ff8135" />
        <stop offset=".33" stopColor="#ff4c04" />
        <stop offset=".5" stopColor="#ffb356" />
        <stop offset=".55" stopColor="#f74b09" />
        <stop offset=".9" stopColor="#ad2500" />
        <stop offset="1" stopColor="#ff883b" />
      </linearGradient>
      <pattern id="grid" width="48" height="24" patternUnits="userSpaceOnUse">
        <path d="M0 12 24 0 48 12 24 24Z" fill="none" stroke="#fff" strokeWidth=".75" />
      </pattern>
      <pattern id="dots" width="6" height="3" patternUnits="userSpaceOnUse">
        <path d="M0 0h1M3 1.5h1" stroke="#fff" />
      </pattern>
      <filter id="light" x="-60%" y="-80%" width="220%" height="260%">
        <feGaussianBlur stdDeviation="13" />
      </filter>
      <g id="traces" fill="none" strokeWidth="1">
        <path d="M-94 28H-72L-59 15H-40M-86 36H-65L-44 15M-94 -24H-77L-61 -8H-47M-81 -45H-58L-48 -35" />
        <path d="M-93 55H-50L-35 40M-89 65H-37L-21 49H2L17 34M-93 74H-60M-30 94V80L-15 65H12L28 49H56L78 27H94" />
        <path d="M-14 94V78H20L35 63H60L83 40H93M-4 93H25L44 74H68L83 59H96M65 94V86L83 68" />
        {[[ -94, 28 ], [ -86, 36 ], [ -81, -45 ], [ -60, 74 ], [ -50, 55 ], [ 83, 68 ], [ 56, 49 ], [ -14, 78 ]].map(([x, y]) =>
          <circle key={x} cx={x} cy={y} r="1.7" />
        )}
      </g>
      <g id="corner">
        <circle r="4.5" fill="#121213" fillOpacity=".42" stroke="currentColor" />
        <circle r="1.7" fill="currentColor" />
      </g>
    </defs>
  )
}

function Plate({ top }: { top: boolean }) {
  return (
    <g className={styles.plate} color={top ? "#ffdfad" : "#b0b0b4"}>
      {top && <path d={surface} fill="#ff5900" opacity=".54" filter="url(#light)" />}
      <path d={`${edge}v13q0 3.5 -7 7L14 115.5q-14 7 -28 0L-205 20q-7 -3.5 -7 -7Z`}
        fill={top ? "url(#ember)" : "url(#bevel)"} stroke="currentColor" strokeOpacity=".7" />
      <path d={edge} transform="translate(0 9)" fill="none" stroke="#08080a" strokeOpacity=".5" />
      <path d={edge} transform="translate(0 11)" fill="none" stroke="currentColor" strokeOpacity=".65" />
      <path className={styles.signal} d={edge} pathLength="1" transform="translate(0 11)" fill="none"
        stroke={top ? "#fff6cf" : "#ff803a"} strokeWidth="2" />
      <path d={surface} fill={top ? "url(#amber)" : "url(#glass)"} stroke="currentColor" strokeWidth="1.4" />
      <path d={surface} fill="url(#grid)" opacity={top ? ".22" : ".14"} />
      <path d={surface} fill="url(#dots)" opacity=".18" />
      <path d={surface} transform="scale(.947)" fill="none" stroke="currentColor" strokeOpacity=".7" />
      <g transform={projection}>
        <g stroke="currentColor" opacity={top ? ".36" : ".5"}>
          <use href="#traces" />
          <use href="#traces" transform="rotate(180)" />
        </g>
        <use href="#corner" x="-88" y="-88" />
        <use href="#corner" x="88" y="-88" />
        <use href="#corner" x="-88" y="88" />
        <use href="#corner" x="88" y="88" />
      </g>
      <path d="M-180 25l48 24" stroke={top ? "#fff6ce" : "#17181a"} strokeWidth="5" strokeDasharray="1.5 3" />
      <path d="M42 91 61 81.5m6 -3 5 -2.5m6 -3 5 -2.5" stroke={top ? "#fff5d5" : "#ff783d"} strokeWidth="3" strokeLinecap="round" />
      {top && (
        <g transform={projection}>
          <path d={folder} fill="#7e1d00" filter="url(#light)" />
          <path d={folder} fill="#ffb578" transform="translate(-2 -2)" />
          <path d={folder} fill="#fff3df" transform="translate(-7 -7)" />
          <path d="M-37 -14 H34" stroke="#fa6623" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}
    </g>
  )
}

export function LayerDiagram() {
  return (
    <svg viewBox="0 0 690 570" className={styles.diagram} aria-label="Explore the three AFS layers" role="group">
      <DrawingTools />
      <g transform="translate(282 153)" aria-hidden="true">
        <path d="M-212 -35v345 M212 -35v345 M0 -133v535" stroke="#969699" strokeDasharray="3 5" opacity=".55" />
        <path d={surface} transform="translate(0 280)" fill="none" stroke="#929294" strokeDasharray="3 5" opacity=".5" />
        <path d="M-248 -92h12m-6 -6v12M230 -92h12m-6 -6v12M-248 327h12m-6 -6v12M230 327h12m-6 -6v12" stroke="#a9a9ab" />
      </g>
      {/* Paint back to front. The links use the same catalog as the reference. */}
      {afsPathGroups.map(({ id, title }, index) => (
        <a key={id} href={`/docs#${id}`} aria-label={`Read about ${title}`} className={styles.layer}>
          <g transform={`translate(282 ${153 + index * 121})`}>
            <Plate top={index === 0} />
            <g className={styles.caption}>
              <path d="M185 29h32l30 -30h15" stroke="currentColor" fill="none" />
              <circle cx="185" cy="29" r="4" fill="currentColor" stroke="#151515" strokeWidth="1.5" />
              <rect x="260" y="-24" width="144" height="48" fill="transparent" />
              {id === "truth" && (
                <text x="273" y="-3" fill="currentColor" className={styles.stacked}>
                  Source<tspan x="273" dy="1.08em">of truth</tspan>
                </text>
              )}
              <text x="273" y=".34em" fill="currentColor" className={id === "truth" ? styles.single : undefined}>
                {title}
              </text>
            </g>
          </g>
        </a>
      )).reverse()}
    </svg>
  )
}
