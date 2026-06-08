import { motion } from 'framer-motion'
import { BRAND } from '../lib/constants'
import { useToast } from './Toast'
import { useBriefModal } from '../lib/briefModal'
import { useSound } from '../lib/sound'

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

export default function CTA() {
  const toast = useToast()
  const { openModal } = useBriefModal()
  const { playClick } = useSound()

  const copyEmail = (e: React.MouseEvent) => {
    e.preventDefault()
    playClick()
    navigator.clipboard.writeText(BRAND.email)
    toast.show('Email copied! Talk soon.')
  }

  return (
    <section className="relative overflow-hidden border-t border-studio-border py-20 md:py-36 text-center">

      {/* Lime glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: '80vw',
          height: '70vh',
          background:
            'radial-gradient(ellipse 70% 80% at 50% 50%, rgba(202,255,71,0.18) 0%, rgba(202,255,71,0.06) 50%, transparent 75%)',
        }}
      />

      <div className="relative max-w-[900px] mx-auto px-5 md:px-10">

        <motion.p
          className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          / Let's work
        </motion.p>

        <motion.h2
          className="font-display font-extrabold tracking-[-0.04em] text-studio-cream leading-[0.95] mb-12"
          style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: EXPO }}
        >
          Let's build something<br />
          <span style={{ WebkitTextStroke: '2px rgb(var(--lime))', color: 'transparent' }}>
            the internet deserves.
          </span>
        </motion.h2>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.3, ease: EXPO }}
        >
          <button
            onClick={() => { playClick(); openModal() }}
            className="inline-flex items-center gap-2 bg-lime text-studio-black font-display font-bold text-[13.5px] tracking-[-0.01em] px-7 py-[14px] rounded-full hover:bg-white transition-colors duration-200"
          >
            Start a project →
          </button>
          <button
            onClick={copyEmail}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-studio-muted hover:text-studio-cream transition-colors duration-200 border border-studio-border rounded-full px-6 py-[14px]"
          >
            Copy email ↗
          </button>
        </motion.div>

      </div>
    </section>
  )
}
