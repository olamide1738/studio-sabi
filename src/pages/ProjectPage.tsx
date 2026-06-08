import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect } from 'react'
import PageLayout from '../components/PageLayout'
import { WORK, PROJECT_DETAILS } from '../lib/constants'

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

function FadeIn({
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay, ease: EXPO }}
    >
      {children}
    </motion.div>
  )
}

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const project = WORK.find(p => p.id === id)
  const detail  = id ? PROJECT_DETAILS[id] : undefined

  useEffect(() => {
    if (!project) navigate('/work', { replace: true })
  }, [project, navigate])

  if (!project || !detail) return null

  const nextProject = WORK[(WORK.indexOf(project) + 1) % WORK.length]

  return (
    <PageLayout>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        className="relative h-[70vh] min-h-[480px] flex flex-col justify-between p-8 md:p-14 overflow-hidden"
      >
        {/* Photo */}
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Colour tint */}
        <div
          className="absolute inset-0 opacity-55 pointer-events-none"
          style={{ background: `linear-gradient(135deg, ${project.gradientFrom}ee, ${project.gradientTo}aa)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />

        {/* Back link */}
        <motion.div
          className="relative flex items-center justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            to="/work"
            className="flex items-center gap-2 text-[11px] font-body font-semibold uppercase tracking-[0.14em] text-white/60 hover:text-white transition-colors duration-200"
          >
            ← All work
          </Link>
          <span className="text-[11px] font-body text-white/40 tracking-[0.1em]">
            {project.year}
          </span>
        </motion.div>

        {/* Title */}
        <div className="relative">
          <motion.p
            className="text-[10.5px] font-body font-semibold uppercase tracking-[0.16em] text-white/50 mb-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: EXPO }}
          >
            {project.category}
          </motion.p>
          <motion.h1
            className="font-display font-extrabold tracking-[-0.04em] text-white leading-[0.92]"
            style={{ fontSize: 'clamp(3.5rem, 8vw, 7rem)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: EXPO }}
          >
            {project.title}
          </motion.h1>
          <motion.div
            className="flex flex-wrap gap-2 mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {project.tags.map(tag => (
              <span key={tag} className="text-[10.5px] font-body text-white/50 border border-white/15 rounded-full px-3 py-1">
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Overview ─────────────────────────────────────────────────────── */}
      <section className="max-w-[1080px] mx-auto px-5 md:px-10 py-16 md:py-24 border-b border-studio-border">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-10 md:gap-20 items-start">

          <FadeIn delay={0.05}>
            <p className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-4">
              / Overview
            </p>
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-[10px] font-body font-semibold uppercase tracking-[0.12em] text-studio-muted mb-1">Category</p>
                <p className="text-[14px] font-body text-studio-cream">{project.category}</p>
              </div>
              <div>
                <p className="text-[10px] font-body font-semibold uppercase tracking-[0.12em] text-studio-muted mb-1">Year</p>
                <p className="text-[14px] font-body text-studio-cream">{project.year}</p>
              </div>
              <div>
                <p className="text-[10px] font-body font-semibold uppercase tracking-[0.12em] text-studio-muted mb-1">Studio</p>
                <p className="text-[14px] font-body text-studio-cream">Studio Sabi</p>
              </div>
            </div>
          </FadeIn>

          <div className="flex flex-col gap-8">
            <FadeIn delay={0.15}>
              <p className="text-[16px] md:text-[18px] font-body text-studio-cream leading-[1.8]">
                {detail.overview}
              </p>
            </FadeIn>
            <FadeIn delay={0.25}>
              <p className="text-[14px] font-body text-studio-muted leading-[1.85]">
                {detail.challenge}
              </p>
            </FadeIn>
          </div>

        </div>
      </section>

      {/* ── Deliverables ─────────────────────────────────────────────────── */}
      <section className="max-w-[1080px] mx-auto px-5 md:px-10 py-16 md:py-24 border-b border-studio-border">
        <FadeIn>
          <p className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-2">
            / What we delivered
          </p>
          <h2 className="font-display font-extrabold text-[2rem] tracking-[-0.035em] text-studio-cream mb-12">
            Scope of work.
          </h2>
        </FadeIn>

        <div className="flex flex-col">
          {detail.services.map((service, i) => (
            <FadeIn key={service} delay={i * 0.05}>
              <div className="flex items-center gap-6 py-5 border-t border-studio-border">
                <span className="font-display font-extrabold text-[1.2rem] tracking-[-0.03em] text-studio-muted/30 w-10 shrink-0 leading-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="font-display font-bold text-[1.1rem] tracking-[-0.02em] text-studio-cream">
                  {service}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── Next project ─────────────────────────────────────────────────── */}
      <section className="max-w-[1080px] mx-auto px-5 md:px-10 py-16 md:py-24 border-b border-studio-border">
        <FadeIn>
          <p className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-8">
            / Next project
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <Link to={`/work/${nextProject.id}`} className="group block">
            <div
              className="relative w-full overflow-hidden rounded-2xl h-[260px] md:h-[340px]"
            >
              <img
                src={nextProject.image}
                alt={nextProject.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0 opacity-55 group-hover:opacity-45 transition-opacity duration-500"
                style={{ background: `linear-gradient(135deg, ${nextProject.gradientFrom}ee, ${nextProject.gradientTo}99)` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="text-[10.5px] text-white/50 font-semibold uppercase tracking-[0.14em] mb-2">
                  {nextProject.category}
                </p>
                <h3 className="font-display font-extrabold text-[2rem] tracking-[-0.03em] text-white leading-none group-hover:text-lime transition-colors duration-300">
                  {nextProject.title} →
                </h3>
              </div>
            </div>
          </Link>
        </FadeIn>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="max-w-[1080px] mx-auto px-5 md:px-10 py-16 md:py-20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <FadeIn>
          <h2 className="font-display font-extrabold text-[1.8rem] tracking-[-0.035em] text-studio-cream">
            Want something similar?
          </h2>
          <p className="text-[13px] text-studio-muted mt-2">
            We'd love to hear about your project.
          </p>
        </FadeIn>
        <FadeIn delay={0.15}>
          <a
            href="/#contact"
            className="inline-flex items-center gap-2 bg-lime text-studio-black font-display font-bold text-[13px] px-7 py-[14px] rounded-full hover:bg-white transition-colors duration-200 whitespace-nowrap"
          >
            Start a project →
          </a>
        </FadeIn>
      </section>

    </PageLayout>
  )
}
