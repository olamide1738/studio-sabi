import { motion } from 'framer-motion'
import PageLayout from '../components/PageLayout'

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

const VALUES = [
  { num: '01', title: 'Craft over templates', desc: 'Every pixel is intentional. We don\'t touch page builders or pre-built themes. Every product we ship is designed and coded from the ground up.' },
  { num: '02', title: 'Radical clarity',       desc: 'No jargon, no vague briefs, no "we\'ll figure it out later." We define success clearly before we write a single line of code.' },
  { num: '03', title: 'Ship, then improve',    desc: 'Done is better than perfect. We get to market fast, then iterate based on real user feedback, not assumptions.' },
  { num: '04', title: 'Lagos to the world',    desc: 'We\'re proud to be African. Our work carries a distinct energy and perspective that we bring to every project, wherever the client is.' },
]

const STATS = [
  { value: '5+',   label: 'Years of craft'     },
  { value: '30+',  label: 'Projects shipped'   },
  { value: '3',    label: 'Service lines'      },
  { value: '2026', label: 'Est. Lagos'         },
]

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

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay, ease: EXPO }}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <PageLayout>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative max-w-[1080px] mx-auto px-5 md:px-10 pt-16 md:pt-24 overflow-hidden">

        {/* Decorative stroke "SABI." */}
        <div
          aria-hidden
          className="absolute right-[-1rem] top-[-1rem] pointer-events-none select-none font-display font-extrabold leading-[0.85] tracking-[-0.06em]"
          style={{
            fontSize: 'clamp(10rem, 20vw, 18rem)',
            WebkitTextStroke: '1.5px rgb(var(--lime) / 0.07)',
            color: 'transparent',
          }}
        >
          SABI.
        </div>

        <motion.p
          className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          / About us
        </motion.p>

        <div className="max-w-[760px]">
          <LineReveal delay={0.18}>
            <h1
              className="font-display font-extrabold text-studio-cream leading-[0.92] tracking-[-0.04em]"
              style={{ fontSize: 'clamp(3.4rem, 6.5vw, 7rem)' }}
            >
              We are
            </h1>
          </LineReveal>
          <LineReveal delay={0.3}>
            <h1
              className="font-display font-extrabold text-lime leading-[0.92] tracking-[-0.04em]"
              style={{ fontSize: 'clamp(3.4rem, 6.5vw, 7rem)' }}
            >
              Studio Sabi.
            </h1>
          </LineReveal>
        </div>

        <motion.p
          className="mt-8 text-[14px] text-studio-muted leading-[1.85] max-w-[480px]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.48, ease: EXPO }}
        >
          A design and development studio from Lagos. We partner with founders,
          startups, and brands to build products that combine sharp aesthetics
          with production-grade engineering. No templates, no shortcuts.
        </motion.p>

        {/* Stats strip */}
        <motion.div
          className="mt-14 grid grid-cols-2 md:grid-cols-4 border-t border-studio-border divide-x divide-studio-border"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.62 }}
        >
          {STATS.map((s, i) => (
            <div key={i} className="py-7 px-5 md:px-7 first:pl-0">
              <p className="font-display font-extrabold tracking-[-0.04em] text-studio-cream leading-none" style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)' }}>
                {s.value}
              </p>
              <p className="text-[10px] text-studio-muted mt-2 uppercase tracking-[0.12em]">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── Story ────────────────────────────────────────────────────────── */}
      <section className="relative border-t border-b border-studio-border overflow-hidden">
        {/* Decorative "02" */}
        <div
          aria-hidden
          className="absolute left-[-2rem] top-1/2 -translate-y-1/2 pointer-events-none select-none font-display font-extrabold leading-none tracking-[-0.06em]"
          style={{
            fontSize: 'clamp(14rem, 28vw, 28rem)',
            WebkitTextStroke: '1.5px rgb(var(--studio-bd2))',
            color: 'transparent',
          }}
        >
          02
        </div>

        <div className="relative max-w-[1080px] mx-auto px-5 md:px-10 py-16 md:py-28 grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-10 md:gap-20">

          {/* Left */}
          <div>
            <FadeIn>
              <p className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-5">/ Our story</p>
              <h2
                className="font-display font-extrabold text-studio-cream leading-[0.95] tracking-[-0.04em]"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 3.2rem)' }}
              >
                Born in Lagos.<br />Built for<br />the world.
              </h2>
            </FadeIn>

            <FadeIn delay={0.15} className="mt-8">
              <div className="inline-flex items-center gap-2 bg-studio-s1 border border-studio-border rounded-full px-4 py-[7px]">
                <span className="h-[5px] w-[5px] rounded-full bg-lime" />
                <span className="text-[10px] font-body font-semibold uppercase tracking-[0.14em] text-studio-muted">
                  Est. Lagos 2026
                </span>
              </div>
            </FadeIn>
          </div>

          {/* Right — paragraphs */}
          <div className="flex flex-col gap-6">
            {[
              'Studio Sabi started in 2026 as a one-person design shop out of a Lagos apartment — just a laptop, Figma, and a conviction that African digital products deserved better craft.',
              'Fast forward to today: we\'re a focused team of designers and engineers who have shipped 30+ projects across fintech, health, logistics, and consumer tech. Our clients range from early-stage founders to established brands expanding their digital presence.',
              'The name "Sabi" is Pidgin English for "to know how," and it captures exactly what we\'re about: knowing our craft deeply and applying it with intention.',
            ].map((p, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <p className="text-[13.5px] text-studio-muted leading-[1.9] border-l-2 border-studio-border pl-5 hover:border-lime hover:text-studio-cream/70 transition-colors duration-300">
                  {p}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────────────────── */}
      <section className="max-w-[1080px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <FadeIn className="mb-14">
          <p className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-3">/ What we stand for</p>
          <h2
            className="font-display font-extrabold text-studio-cream leading-[0.95] tracking-[-0.04em]"
            style={{ fontSize: 'clamp(2.6rem, 4.5vw, 4.5rem)' }}
          >
            Our values.
          </h2>
        </FadeIn>

        <div className="flex flex-col">
          {VALUES.map((v, i) => (
            <FadeIn key={v.num} delay={i * 0.07}>
              <motion.div
                className="group relative grid grid-cols-[52px_1fr] md:grid-cols-[88px_1fr_2fr] gap-x-4 md:gap-x-8 gap-y-2 py-7 md:py-9 border-t border-studio-border items-start cursor-default rounded-sm px-2"
                whileHover={{ backgroundColor: 'rgb(var(--studio-s1))' }}
                transition={{ duration: 0.18 }}
              >
                {/* Lime left bar */}
                <motion.div
                  className="absolute left-0 top-0 bottom-0 w-[2px] bg-lime origin-top rounded-full"
                  initial={{ scaleY: 0 }}
                  whileHover={{ scaleY: 1 }}
                  transition={{ duration: 0.22 }}
                />

                {/* Number */}
                <span
                  className="font-display font-extrabold leading-none tracking-[-0.04em] text-studio-muted/20 group-hover:text-studio-muted/50 transition-colors duration-200"
                  style={{ fontSize: 'clamp(1.8rem, 2.8vw, 2.4rem)' }}
                >
                  {v.num}
                </span>

                {/* Title */}
                <h3 className="font-display font-bold tracking-[-0.025em] text-studio-cream group-hover:text-lime transition-colors duration-200 pt-[3px] text-[1.05rem] md:text-[1.2rem]">
                  {v.title}
                </h3>

                {/* Description */}
                <p className="text-[13px] text-studio-muted leading-[1.8] col-start-2 md:col-auto group-hover:text-studio-cream/60 transition-colors duration-200">
                  {v.desc}
                </p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="border-t border-studio-border bg-studio-s1">
        <div className="max-w-[1080px] mx-auto px-5 md:px-10 py-16 md:py-28 flex flex-col md:flex-row md:items-center md:justify-between gap-10">
          <FadeIn className="max-w-[560px]">
            <h2
              className="font-display font-extrabold text-studio-cream leading-[0.93] tracking-[-0.04em]"
              style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4.5rem)' }}
            >
              Ready to build<br />
              <span className="text-lime">something sabi?</span>
            </h2>
            <p className="text-[13.5px] text-studio-muted mt-5 leading-[1.8]">
              We're taking on new projects. Let's talk about yours.
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="shrink-0">
            <a
              href="/#contact"
              className="inline-flex items-center gap-3 bg-lime text-studio-black font-display font-bold text-[13px] px-8 py-[15px] rounded-full hover:bg-white transition-colors duration-200"
            >
              Start a project
              <span className="text-[15px] leading-none">→</span>
            </a>
          </FadeIn>
        </div>
      </section>

    </PageLayout>
  )
}
