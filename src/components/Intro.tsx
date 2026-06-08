import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

function Counter({ to, duration = 1.6 }: { to: number; duration?: number }) {
  const ref  = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * to))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, to, duration])

  return <span ref={ref}>{count}</span>
}

function FadeInView({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: EXPO }}
    >
      {children}
    </motion.div>
  )
}

export default function Intro() {
  return (
    <section className="border-t border-studio-border">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 py-16 md:py-28 grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-10 md:gap-16 items-start md:items-center">

        {/* Left — giant stroke headline */}
        <FadeInView delay={0.05}>
          <div
            className="font-display font-extrabold leading-[0.88] tracking-[-0.05em] select-none"
            style={{
              fontSize: 'clamp(5.5rem, 13vw, 12rem)',
              WebkitTextStroke: '2px rgb(var(--lime))',
              color: 'transparent',
            }}
          >
            WE<br />SABI.
          </div>
        </FadeInView>

        {/* Right — copy */}
        <div className="flex flex-col gap-7">
          <FadeInView delay={0.15}>
            <p className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase">
              / Studio
            </p>
          </FadeInView>

          <FadeInView delay={0.25}>
            <h2 className="font-display font-bold text-[1.55rem] tracking-[-0.03em] text-studio-cream leading-[1.28]">
              We build digital products that,<br />omo, actually work.
            </h2>
          </FadeInView>

          <FadeInView delay={0.35}>
            <p className="text-[14px] text-studio-muted leading-[1.85]">
              Studio Sabi is a Lagos-based design and development studio crafting
              web and mobile experiences that blend sharp aesthetics with
              serious engineering. No templates, no shortcuts. Just work that
              slaps and ships.
            </p>
          </FadeInView>

          <FadeInView delay={0.45}>
            <div className="grid grid-cols-2 gap-6 pt-3 border-t border-studio-border">
              {[
                { num: 5,  suffix: '+', label: 'Years of craft' },
                { num: 30, suffix: '+', label: 'Projects delivered' },
              ].map((stat) => (
                <div key={stat.label} className="pt-5">
                  <p className="font-display font-extrabold text-[2.8rem] tracking-[-0.04em] text-studio-cream leading-none">
                    <Counter to={stat.num} />{stat.suffix}
                  </p>
                  <p className="text-[12px] text-studio-muted mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </FadeInView>
        </div>

      </div>
    </section>
  )
}
