import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'
import { useAnimate } from 'framer-motion'

type Theme = 'dark' | 'light'

interface Ripple { x: number; y: number; target: Theme; bg: string }

interface ThemeCtx {
  theme: Theme
  toggle: (x: number, y: number) => void
  isDark: boolean
}

const Ctx = createContext<ThemeCtx>({ theme: 'dark', toggle: () => {}, isDark: true })

// ── Ripple overlay — grows then fades, no flash ───────────────────────────────
function RippleOverlay({
  ripple,
  onApply,
  onDone,
}: {
  ripple: Ripple
  onApply: () => void
  onDone: () => void
}) {
  const [scope, animate] = useAnimate()
  const onApplyRef = useRef(onApply)
  const onDoneRef  = useRef(onDone)
  onApplyRef.current = onApply
  onDoneRef.current  = onDone

  useEffect(() => {
    let active = true

    async function run() {
      // Phase 1: circle expands from button to cover entire viewport
      await animate(
        scope.current,
        { clipPath: `circle(200vmax at ${ripple.x}px ${ripple.y}px)` },
        { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      )
      if (!active) return

      // Phase 2: apply theme while overlay is fully opaque (user sees nothing change)
      onApplyRef.current()

      // Phase 3: fade overlay out — new theme reveals underneath smoothly
      await animate(scope.current, { opacity: 0 }, { duration: 0.25, ease: 'easeOut' })
      if (!active) return

      onDoneRef.current()
    }

    run()
    return () => { active = false }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={scope}
      aria-hidden
      className="fixed inset-0 pointer-events-none"
      style={{
        zIndex: 99999,
        background: ripple.bg,
        clipPath: `circle(0px at ${ripple.x}px ${ripple.y}px)`,
        opacity: 1,
        willChange: 'clip-path, opacity',
      }}
    />
  )
}

// ── Provider ──────────────────────────────────────────────────────────────────
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark'
    return (localStorage.getItem('sabi-theme') as Theme) ?? 'dark'
  })

  const [ripple, setRipple] = useState<Ripple | null>(null)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'light') root.classList.add('light')
    else root.classList.remove('light')
    localStorage.setItem('sabi-theme', theme)
  }, [theme])

  const toggle = useCallback((x: number, y: number) => {
    if (ripple) return
    const target = theme === 'dark' ? 'light' : 'dark'
    const bg = target === 'light' ? 'rgb(245,244,240)' : 'rgb(9,9,9)'
    setRipple({ x, y, target, bg })
  }, [theme, ripple])

  // Called when circle is fully opaque — safe to flip theme
  const handleApply = useCallback(() => {
    if (!ripple) return
    const root = document.documentElement
    if (ripple.target === 'light') root.classList.add('light')
    else root.classList.remove('light')
    localStorage.setItem('sabi-theme', ripple.target)
    setTheme(ripple.target)
  }, [ripple])

  // Called after fade-out completes — remove overlay
  const handleDone = useCallback(() => setRipple(null), [])

  return (
    <Ctx.Provider value={{ theme, toggle, isDark: theme === 'dark' }}>
      {children}
      {ripple && (
        <RippleOverlay
          ripple={ripple}
          onApply={handleApply}
          onDone={handleDone}
        />
      )}
    </Ctx.Provider>
  )
}

export const useTheme = () => useContext(Ctx)
