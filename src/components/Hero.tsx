import { motion } from 'framer-motion'
import { BRAND } from '../lib/constants'

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

const STATS = [
  { value: '5+',  label: 'Years of craft' },
  { value: '30+', label: 'Projects shipped' },
  { value: 'NG',  label: 'Lagos, Nigeria' },
] as const

function LineReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: EXPO }}
      >
        {children}
      </motion.div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative h-screen bg-studio-black border-b border-studio-border flex flex-col justify-between px-5 md:px-10 pt-[5.5rem] pb-8 overflow-hidden">

      {/* ── Decorative "01" — right side background ──────────────────────
           Echoes the WE SABI. stroke technique in the Intro section.
           Low opacity so it layers behind content without competing.
      ──────────────────────────────────────────────────────────────────── */}
      <motion.div
        aria-hidden
        className="absolute right-[-1rem] top-1/2 -translate-y-[52%] pointer-events-none select-none font-display font-extrabold leading-[0.85] tracking-[-0.06em]"
        style={{
          fontSize: 'clamp(14rem, 26vw, 26rem)',
          WebkitTextStroke: '1.5px rgb(var(--lime) / 0.15)',
          color: 'transparent',
        }}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, delay: 0.25, ease: EXPO }}
      >
        01
      </motion.div>

      {/* ── Vertical right-edge label ────────────────────────────────── */}
      <motion.div
        aria-hidden
        className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none hidden md:block"
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <span className="text-[9px] font-body font-semibold uppercase tracking-[0.22em] text-studio-muted/40 whitespace-nowrap">
          Studio Sabi · Lagos · 2026–Present
        </span>
      </motion.div>

      {/* ── Corner metadata ──────────────────────────────────────────── */}
      <div className="flex items-start justify-between">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="text-[10px] font-body font-semibold uppercase tracking-[0.2em] text-studio-muted">
            {BRAND.location}
          </p>
          <p className="text-[10.5px] font-body text-studio-cream/25 mt-[3px]">
            Design &amp; development studio
          </p>
        </motion.div>

        <motion.p
          className="text-[10px] font-body font-semibold uppercase tracking-[0.2em] text-studio-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Est. 2026
        </motion.p>
      </div>

      {/* ── Main headline ─────────────────────────────────────────────── */}
      <div className="max-w-[800px]">

        {/* Section label + lime rule */}
        <motion.div
          className="flex items-center gap-3 mb-7"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="text-[10.5px] font-body font-semibold uppercase tracking-[0.14em] text-lime">
            / Studio Sabi
          </span>
          <span className="flex-1 h-[1px] bg-lime/20 max-w-[80px]" />
        </motion.div>

        <LineReveal delay={0.28}>
          <h1
            className="font-display font-extrabold leading-[0.94] tracking-[-0.04em] text-studio-cream"
            style={{ fontSize: 'clamp(3rem, 4.5vw, 4.5rem)' }}
          >
            Digital products,
          </h1>
        </LineReveal>
        <LineReveal delay={0.4}>
          <h1
            className="font-display font-extrabold leading-[0.94] tracking-[-0.04em] text-lime"
            style={{ fontSize: 'clamp(3rem, 4.5vw, 4.5rem)' }}
          >
            built different.
          </h1>
        </LineReveal>

        <motion.p
          className="mt-7 text-[13px] font-body text-studio-muted leading-[1.85] max-w-[400px]"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.58, ease: EXPO }}
        >
          {BRAND.subline}
        </motion.p>

      </div>

      {/* ── Bottom row ────────────────────────────────────────────────── */}
      <div>
        {/* Horizontal rule */}
        <motion.div
          className="border-t border-studio-border mb-6"
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.65, ease: EXPO }}
        />

        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          {/* Stats */}
          <motion.div
            className="flex items-end gap-6 md:gap-10"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75, ease: EXPO }}
          >
            {STATS.map(({ value, label }, i) => (
              <div key={i}>
                <p className="font-display font-extrabold text-[2rem] tracking-[-0.04em] text-studio-cream leading-none">
                  {value}
                </p>
                <p className="text-[10.5px] font-body text-studio-muted mt-1">{label}</p>
              </div>
            ))}
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            className="flex items-center gap-4 md:gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.85 }}
          >
            <span className="text-[10px] font-body font-semibold uppercase tracking-[0.16em] text-studio-muted">
              Scroll to explore ↓
            </span>
          </motion.div>
        </div>
      </div>

    </section>
  )
}
