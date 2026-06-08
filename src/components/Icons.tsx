// Central SVG icon library — no emojis, no unicode arrows anywhere in the project.
// All icons use currentColor so they inherit text colour from their parent.

type IconProps = { size?: number; className?: string }

export function ArrowRight({ size = 14, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M2 7h10M8 3l4 4-4 4" />
    </svg>
  )
}

export function ArrowUpRight({ size = 14, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M3 11L11 3M5 3h6v6" />
    </svg>
  )
}

export function ArrowDown({ size = 14, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M7 2v10M3 8l4 4 4-4" />
    </svg>
  )
}

export function ArrowLeft({ size = 14, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 7H2M6 3L2 7l4 4" />
    </svg>
  )
}

export function Check({ size = 14, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M2 7l4 4 6-7" />
    </svg>
  )
}

export function CookieIcon({ size = 16, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <circle cx="8" cy="8" r="6.25" />
      <circle cx="5.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="9"   cy="5"   r="0.75" fill="currentColor" stroke="none" />
      <circle cx="10"  cy="9.5" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="6"   cy="10.5"r="0.75" fill="currentColor" stroke="none" />
      <path d="M8 3.5c.5-.2 1.2-.1 1.5.4" />
    </svg>
  )
}

export function Sun({ size = 14, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className} aria-hidden>
      <circle cx="7" cy="7" r="2.5" />
      <path d="M7 1v1.5M7 11.5V13M1 7h1.5M11.5 7H13M2.93 2.93l1.06 1.06M10.01 10.01l1.06 1.06M2.93 11.07l1.06-1.06M10.01 3.99l1.06-1.06" />
    </svg>
  )
}

export function Moon({ size = 14, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className} aria-hidden>
      <path d="M12 9.33A6 6 0 0 1 4.67 2a6 6 0 1 0 7.33 7.33z" />
    </svg>
  )
}

export function VolumeOn({ size = 14, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M1.5 5H4.5L8.5 2V12L4.5 9H1.5V5Z" />
      <path d="M10.5 4.5C11.4 5.4 11.9 6.2 11.9 7C11.9 7.8 11.4 8.6 10.5 9.5" />
    </svg>
  )
}

export function VolumeOff({ size = 14, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M1.5 5H4.5L8.5 2V12L4.5 9H1.5V5Z" />
      <path d="M11 5.5L13 7.5M13 5.5L11 7.5" />
    </svg>
  )
}
