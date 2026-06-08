import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BRAND } from '../lib/constants'
import SplitMark from './SplitMark'

const LINKS = [
  { num: '01', label: 'Work',     to: '/work'     },
  { num: '02', label: 'Services', to: '/services' },
  { num: '03', label: 'About',    to: '/about'    },
  { num: '04', label: 'Contact',  to: '/#contact' },
]

const SOCIALS = ['Twitter', 'LinkedIn', 'Instagram', 'Behance']
const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

interface Props {
  isOpen: boolean
  onClose: () => void
}

export default function MenuDrawer({ isOpen, onClose }: Props) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[200] bg-studio-black flex flex-col"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{    opacity: 0, y: -16 }}
          transition={{ duration: 0.4, ease: EXPO }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 md:px-10 h-[4rem] border-b border-studio-border shrink-0">
            <Link to="/" onClick={onClose} className="flex items-center gap-[10px] no-underline">
              <SplitMark size={30} />
              <span className="font-display font-bold text-[15px] text-studio-cream tracking-[-0.01em]">{BRAND.name}</span>
            </Link>
            <button onClick={onClose} className="text-[11.5px] font-body font-semibold uppercase tracking-[0.14em] text-studio-cream/60 hover:text-studio-cream transition-colors duration-200 border border-studio-border rounded-full px-[14px] py-[5px]">
              Close
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex-1 flex flex-col justify-center px-5 md:px-10 max-w-[1080px] w-full mx-auto">
            {LINKS.map(({ num, label, to }, i) => (
              <motion.div key={label} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, delay: 0.08 + i * 0.07, ease: EXPO }}>
                <Link
                  to={to}
                  onClick={onClose}
                  className="flex items-baseline gap-6 py-6 border-b border-studio-border group no-underline"
                >
                  <span className="text-[10px] font-body text-studio-muted w-6">{num}</span>
                  <span className="font-display font-extrabold leading-none tracking-[-0.04em] text-studio-cream group-hover:text-lime transition-colors duration-200" style={{ fontSize: 'clamp(2.8rem, 5vw, 5rem)' }}>
                    {label}
                  </span>
                  <span className="ml-auto text-studio-muted/0 group-hover:text-studio-muted transition-colors duration-200 text-[12px]">↗</span>
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Footer */}
          <motion.div className="px-5 md:px-10 py-7 border-t border-studio-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 max-w-[1080px] w-full mx-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.45 }}>
            <a href={`mailto:${BRAND.email}`} className="text-[12.5px] font-body text-studio-muted hover:text-studio-cream transition-colors duration-200">
              {BRAND.email}
            </a>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {SOCIALS.map(s => (
                <a key={s} href="#" className="text-[10.5px] font-body font-semibold uppercase tracking-[0.1em] text-studio-muted hover:text-studio-cream transition-colors duration-200">{s}</a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
