import { motion, AnimatePresence } from 'framer-motion'
import { createContext, useContext, useState, useCallback, useRef } from 'react'

// ─── Context ─────────────────────────────────────────────────────────────────

interface ToastCtx {
  show: (message: string) => void
}

const Ctx = createContext<ToastCtx>({ show: () => {} })

export function useToast() {
  return useContext(Ctx)
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout>>()

  const show = useCallback((msg: string) => {
    setMessage(msg)
    setVisible(true)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setVisible(false), 2800)
  }, [])

  return (
    <Ctx.Provider value={{ show }}>
      {children}
      <AnimatePresence>
        {visible && (
          <motion.div
            key="toast"
            className="fixed bottom-8 left-1/2 z-[9999] flex items-center gap-3 bg-studio-s1 border border-studio-border rounded-full px-5 py-3 shadow-lg"
            initial={{ opacity: 0, y: 16, x: '-50%' }}
            animate={{ opacity: 1, y: 0,  x: '-50%' }}
            exit={{    opacity: 0, y: 8,   x: '-50%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="w-2 h-2 rounded-full bg-lime shrink-0" />
            <span className="text-[12.5px] font-body text-studio-cream whitespace-nowrap">{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  )
}
