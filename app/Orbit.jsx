// The hero's particle rings, drawn as dashes that travel along tilted ellipses.
const RINGS = [[236, 92, '7 13', 26], [264, 108, '10 19', 34], [290, 124, '4 17', 44]]

export function Orbit({ front }) {
  return (
    <svg className={front ? 'orbit front' : 'orbit'} viewBox="-300 -230 600 460" aria-hidden="true">
      <defs>
        <linearGradient id="ring" gradientUnits="userSpaceOnUse" x1="-290" x2="290" y1="0" y2="0">
          <stop stopColor="#7d4dff" /><stop offset="0.5" stopColor="#f2406a" /><stop offset="1" stopColor="#ff9a2e" />
        </linearGradient>
      </defs>
      <g transform="rotate(-13) translate(0 34)">
        {RINGS.map(([a, b, dash, s]) => (
          <path key={a} d={front ? `M ${-a} 0 A ${a} ${b} 0 0 0 ${a} 0` : `M ${a} 0 A ${a} ${b} 0 0 0 ${-a} 0`} style={{ animationDuration: `${s}s` }} stroke="url(#ring)" strokeWidth="5" strokeLinecap="round" strokeDasharray={dash} fill="none" />
        ))}
      </g>
    </svg>
  )
}
