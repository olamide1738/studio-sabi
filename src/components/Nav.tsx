import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BRAND } from '../lib/constants'
import { useTheme } from '../lib/theme'
import { useSound } from '../lib/sound'
import { VolumeOn, VolumeOff } from './Icons'
import SplitMark from './SplitMark'
import MenuDrawer from './MenuDrawer'

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

const NAV_LINKS = [
  { label: 'Work',     to: '/work'     },
  { label: 'Services', to: '/services' },
  { label: 'About',    to: '/about'    },
  { label: 'Contact',  to: '/#contact' },
]

function SunIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="7" cy="7" r="2.5"/>
      <path d="M7 1v1.5M7 11.5V13M1 7h1.5M11.5 7H13M2.93 2.93l1.06 1.06M10.01 10.01l1.06 1.06M2.93 11.07l1.06-1.06M10.01 3.99l1.06-1.06"/>
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M12 9.33A6 6 0 0 1 4.67 2a6 6 0 1 0 7.33 7.33z"/>
    </svg>
  )
}

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { isDark, toggle } = useTheme()
  const { muted, toggle: toggleSound } = useSound()
  const { pathname } = useLocation()

  const isActive = (to: string) =>
    to !== '/#contact' && (pathname === to || pathname.startsWith(to + '/'))

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 md:px-10 py-[1.25rem]"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EXPO }}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-[10px] no-underline shrink-0">
          <SplitMark size={30} />
          <span className="font-display font-bold text-[15px] text-studio-cream tracking-[-0.01em]">
            {BRAND.name}
          </span>
        </Link>

        {/* Desktop nav links — hidden on mobile */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className={`text-[11.5px] font-body font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
                isActive(to)
                  ? 'text-studio-cream'
                  : 'text-studio-muted hover:text-studio-cream'
              }`}
            >
              {label}
              {isActive(to) && (
                <span className="block h-[1.5px] bg-lime mt-[3px] rounded-full" />
              )}
            </Link>
          ))}
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-3">
          {/* Sound toggle */}
          <button
            onClick={toggleSound}
            aria-label={muted ? 'Enable sounds' : 'Mute sounds'}
            className="w-[32px] h-[32px] flex items-center justify-center text-studio-muted hover:text-studio-cream transition-colors duration-200 border border-studio-border rounded-full"
          >
            {muted ? <VolumeOff size={14} /> : <VolumeOn size={14} />}
          </button>

          {/* Theme toggle */}
          <button
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              toggle(r.left + r.width / 2, r.top + r.height / 2)
            }}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-[32px] h-[32px] flex items-center justify-center text-studio-muted hover:text-studio-cream transition-colors duration-200 border border-studio-border rounded-full"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Menu trigger — mobile only */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden text-[11.5px] font-body font-semibold uppercase tracking-[0.14em] text-studio-cream/60 hover:text-studio-cream transition-colors duration-200 border border-studio-border rounded-full px-[14px] py-[5px]"
          >
            Menu
          </button>

          {/* Desktop CTA */}
          <Link
            to="/#contact"
            className="hidden md:inline-flex items-center gap-1.5 bg-lime text-studio-black font-display font-bold text-[11.5px] tracking-[-0.01em] px-4 py-[7px] rounded-full hover:bg-white transition-colors duration-200"
          >
            Start a project
          </Link>
        </div>
      </motion.nav>

      <MenuDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
