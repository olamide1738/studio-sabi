import { motion } from 'framer-motion'
import { TESTIMONIAL } from '../lib/constants'

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

export default function Testimonials() {
  return (
    <section className="border-t border-studio-border py-16 md:py-24">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10">

        <motion.p
          className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-8 md:mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          / Kind words
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-4">

          {/* Stat card */}
          <motion.div
            className="bg-studio-s1 border border-studio-border rounded-2xl p-8 flex flex-col justify-between"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.05, ease: EXPO }}
          >
            <p className="text-[10.5px] text-studio-muted font-semibold uppercase tracking-[0.12em]">
              Trusted by
            </p>
            <div>
              <p
                className="font-display font-extrabold text-studio-cream leading-none tracking-[-0.05em]"
                style={{ fontSize: 'clamp(4rem, 7vw, 7rem)' }}
              >
                30+
              </p>
              <p className="text-[13px] text-studio-muted mt-2 leading-[1.6]">
                clients across Lagos<br />and beyond
              </p>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <span className="w-[6px] h-[6px] rounded-full bg-lime animate-blink" />
              <span className="text-[10.5px] text-studio-muted font-semibold uppercase tracking-[0.1em]">
                Open for new projects
              </span>
            </div>
          </motion.div>

          {/* Quote card */}
          <motion.div
            className="bg-studio-s1 border border-studio-border rounded-2xl p-10 flex flex-col justify-between"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15, ease: EXPO }}
          >
            {/* Large quote mark */}
            <span
              className="font-display font-extrabold text-lime leading-none select-none"
              style={{ fontSize: '5rem', lineHeight: 1 }}
              aria-hidden
            >
              "
            </span>
            <blockquote className="font-display font-bold text-[1.35rem] tracking-[-0.025em] text-studio-cream leading-[1.38] mt-4 flex-1">
              {TESTIMONIAL.quote}
            </blockquote>
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-studio-border">
              <div>
                <p className="text-[13px] font-semibold text-studio-cream">
                  {TESTIMONIAL.name}
                </p>
                <p className="text-[12px] text-studio-muted mt-[2px]">
                  {TESTIMONIAL.role}, {TESTIMONIAL.company}
                </p>
              </div>
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 14 14" className="fill-lime" aria-hidden>
                    <path d="M7 1l1.55 3.14L12 4.63l-2.5 2.44.59 3.43L7 8.77l-3.09 1.73.59-3.43L2 4.63l3.45-.49L7 1z" />
                  </svg>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
