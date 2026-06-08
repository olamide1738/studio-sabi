import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSound } from '../lib/sound'
import SplitMark from './SplitMark'

const TARGET = 'sabi'
const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

type Particle = { id: number; x: number; y: number; vx: number; vy: number; size: number }

function genParticles(): Particle[] {
  const cx = window.innerWidth  / 2
  const cy = window.innerHeight / 2
  return Array.from({ length: 28 }, (_, i) => {
    const angle  = (i / 28) * Math.PI * 2 + Math.random() * 0.4
    const speed  = 80 + Math.random() * 160
    return {
      id: i,
      x:  cx,
      y:  cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 4 + Math.random() * 8,
    }
  })
}

export default function EasterEgg() {
  const [show, setShow]         = useState(false)
  const [particles, setParticles] = useState<Particle[]>([])
  const { playEasterEgg }       = useSound()

  const trigger = useCallback(() => {
    if (show) return
    setShow(true)
    setParticles(genParticles())
    playEasterEgg()
    setTimeout(() => setParticles([]), 1200)
  }, [show, playEasterEgg])

  useEffect(() => {
    let buf = ''
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase() ?? ''
      if (tag === 'input' || tag === 'textarea') return
      buf = (buf + e.key.toLowerCase()).slice(-TARGET.length)
      if (buf === TARGET) trigger()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [trigger])

  return (
    <>
      {/* Particles */}
      <AnimatePresence>
        {particles.map(p => (
          <motion.div
            key={p.id}
            className="fixed pointer-events-none z-[9998] rounded-full bg-lime"
            style={{ width: p.size, height: p.size, left: p.x, top: p.y }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: p.vx, y: p.vy, opacity: 0, scale: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          />
        ))}
      </AnimatePresence>

      {/* Modal */}
      <AnimatePresence>
        {show && (
          <motion.div
            className="fixed inset-0 z-[9997] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShow(false)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              className="relative z-10 bg-studio-s1 border border-studio-border rounded-2xl p-10 max-w-[420px] w-full text-center"
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1,   opacity: 1, y: 0  }}
              exit={{    scale: 0.92, opacity: 0, y: 10 }}
              transition={{ duration: 0.45, ease: EXPO }}
              onClick={e => e.stopPropagation()}
            >
              <div className="mx-auto mb-6">
                <SplitMark size={56} />
              </div>

              <h2 className="font-display font-extrabold text-[2rem] tracking-[-0.04em] text-studio-cream leading-tight mb-3">
                Omo,<br />
                <span className="text-lime">you sabi!</span>
              </h2>

              <p className="text-[13px] text-studio-muted leading-[1.8] mb-8">
                You found the easter egg. Real ones know. The craft is in the details and you just proved you're paying attention.
              </p>

              <button
                onClick={() => setShow(false)}
                className="inline-flex items-center gap-2 bg-lime text-studio-black font-display font-bold text-[12.5px] px-6 py-3 rounded-full hover:bg-white transition-colors duration-200"
              >
                Back to the work
              </button>

              <p className="mt-5 text-[10px] text-studio-muted/40 uppercase tracking-[0.14em]">
                na you sabi
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
