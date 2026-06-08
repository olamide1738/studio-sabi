import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import SplitMark from './SplitMark'

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1800)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 bg-studio-black z-[99999] flex items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1,    opacity: 1 }}
            exit={{    scale: 1.15,  opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-5"
          >
            {/* Logo mark */}
            <SplitMark size={56} />

            {/* Loading bar */}
            <div className="w-32 h-[1px] bg-studio-border overflow-hidden rounded-full">
              <motion.div
                className="h-full bg-lime"
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
