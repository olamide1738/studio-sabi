import { createContext, useContext, useState, useCallback, useRef } from 'react'

type SoundCtx = {
  muted: boolean
  toggle: () => void
  playClick: () => void
  playHover: () => void
  playSuccess: () => void
  playEasterEgg: () => void
}

const SoundContext = createContext<SoundCtx>({
  muted: true, toggle: () => {}, playClick: () => {},
  playHover: () => {}, playSuccess: () => {}, playEasterEgg: () => {},
})

type OscType = OscillatorType

function tone(
  ctx: AudioContext,
  freq: number,
  duration: number,
  type: OscType = 'sine',
  vol = 0.08,
  delay = 0,
) {
  const osc  = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.type = type
  osc.frequency.setValueAtTime(freq, ctx.currentTime + delay)
  gain.gain.setValueAtTime(0, ctx.currentTime + delay)
  gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + delay + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration)
  osc.start(ctx.currentTime + delay)
  osc.stop(ctx.currentTime + delay + duration + 0.05)
}

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [muted, setMuted] = useState(
    () => localStorage.getItem('ss-sound') !== 'on',
  )
  const ctxRef = useRef<AudioContext | null>(null)

  const getCtx = useCallback((): AudioContext => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext()
    }
    if (ctxRef.current.state === 'suspended') ctxRef.current.resume()
    return ctxRef.current
  }, [])

  const toggle = useCallback(() => {
    setMuted(m => {
      const next = !m
      localStorage.setItem('ss-sound', next ? 'off' : 'on')
      if (!next) {
        // tiny confirmation chirp when turning on
        try {
          const ctx = new AudioContext()
          tone(ctx, 880, 0.12, 'sine', 0.06)
          setTimeout(() => ctx.close(), 500)
        } catch {}
      }
      return next
    })
  }, [])

  const playClick = useCallback(() => {
    if (muted) return
    try {
      const ctx = getCtx()
      tone(ctx, 300, 0.08, 'triangle', 0.07)
      tone(ctx, 600, 0.06, 'sine',     0.04, 0.04)
    } catch {}
  }, [muted, getCtx])

  const playHover = useCallback(() => {
    if (muted) return
    try {
      const ctx = getCtx()
      tone(ctx, 1400, 0.05, 'sine', 0.025)
    } catch {}
  }, [muted, getCtx])

  const playSuccess = useCallback(() => {
    if (muted) return
    try {
      const ctx = getCtx()
      tone(ctx, 523, 0.18, 'sine', 0.07)       // C5
      tone(ctx, 659, 0.18, 'sine', 0.07, 0.12) // E5
      tone(ctx, 784, 0.28, 'sine', 0.07, 0.24) // G5
    } catch {}
  }, [muted, getCtx])

  const playEasterEgg = useCallback(() => {
    if (muted) return
    try {
      const ctx = getCtx()
      // ascending fanfare
      const notes = [523, 659, 784, 1047]
      notes.forEach((f, i) => tone(ctx, f, 0.22, 'sine', 0.07, i * 0.1))
    } catch {}
  }, [muted, getCtx])

  return (
    <SoundContext.Provider value={{ muted, toggle, playClick, playHover, playSuccess, playEasterEgg }}>
      {children}
    </SoundContext.Provider>
  )
}

export const useSound = () => useContext(SoundContext)
