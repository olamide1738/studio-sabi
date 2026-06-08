/**
 * Studio Sabi — The Split Mark
 * Left half of the S is solid lime; right half is lime outline only.
 * Replicates the logo created in the brand kit SVG.
 */
import { useId } from 'react'

interface Props {
  /** Height (and width) of the rounded-square mark in px */
  size?: number
  /** Override the background fill — defaults to #131313 (near-black) */
  bg?: string
}

export default function SplitMark({ size = 30, bg = '#131313' }: Props) {
  // useId returns e.g. ":r3:" — sanitise for valid SVG id tokens
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const mid = size / 2
  const rx  = Math.round(size * 0.19)
  const fs  = Math.round(size * 0.64)
  const sw  = Math.max(0.8, size * 0.038)

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      aria-hidden
      focusable="false"
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <clipPath id={`${uid}L`}>
          <rect x={0}   y={0} width={mid}  height={size} />
        </clipPath>
        <clipPath id={`${uid}R`}>
          <rect x={mid} y={0} width={mid}  height={size} />
        </clipPath>
      </defs>

      {/* Background square */}
      <rect width={size} height={size} rx={rx} fill={bg} />

      {/* Left half — solid lime */}
      <text
        x={mid} y={mid}
        fontFamily="'Syne', sans-serif"
        fontWeight={800}
        fontSize={fs}
        fill="#CAFF47"
        textAnchor="middle"
        dominantBaseline="central"
        clipPath={`url(#${uid}L)`}
      >S</text>

      {/* Right half — lime outline */}
      <text
        x={mid} y={mid}
        fontFamily="'Syne', sans-serif"
        fontWeight={800}
        fontSize={fs}
        fill="none"
        stroke="#CAFF47"
        strokeWidth={sw}
        textAnchor="middle"
        dominantBaseline="central"
        clipPath={`url(#${uid}R)`}
      >S</text>

      {/* Hairline divider */}
      <line
        x1={mid} y1={size * 0.16}
        x2={mid} y2={size * 0.84}
        stroke="#CAFF47"
        strokeWidth={0.6}
        opacity={0.32}
      />
    </svg>
  )
}
