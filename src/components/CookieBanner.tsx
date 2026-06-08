import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CookieIcon } from './Icons'

const STORAGE_KEY = 'sabi-cookie-consent'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) setVisible(true)
  }, [])

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted')
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem(STORAGE_KEY, 'declined')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 left-1/2 z-[9990] w-full max-w-[560px] px-4"
          style={{ x: '-50%' }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{    opacity: 0, y: 16 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="bg-studio-s1 border border-studio-border rounded-2xl p-5 flex items-start gap-4 shadow-2xl">
            {/* Icon */}
            <div className="w-9 h-9 rounded-xl bg-lime/10 border border-lime/20 flex items-center justify-center shrink-0 text-lime">
              <CookieIcon size={16} />
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-body font-semibold text-studio-cream mb-1">
                We use cookies
              </p>
              <p className="text-[11.5px] font-body text-studio-muted leading-[1.65]">
                We use essential cookies to make the site work, plus analytics to understand how people use it.{' '}
                <Link to="/cookies" className="text-lime hover:underline">
                  Cookie policy
                </Link>
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={decline}
                className="text-[11px] font-body font-semibold uppercase tracking-[0.1em] text-studio-muted hover:text-studio-cream transition-colors duration-200 px-3 py-2"
              >
                Decline
              </button>
              <button
                onClick={accept}
                className="text-[11px] font-body font-semibold uppercase tracking-[0.1em] bg-lime text-studio-black px-4 py-2 rounded-full hover:bg-white transition-colors duration-200"
              >
                Accept
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
