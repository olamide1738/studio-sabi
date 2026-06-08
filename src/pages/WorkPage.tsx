import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { WORK } from '../lib/constants'
import PageLayout from '../components/PageLayout'

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

const FILTERS = ['All', 'Web', 'Mobile', 'Brand'] as const
type Filter = typeof FILTERS[number]

const CATEGORY_MAP: Record<string, Filter> = {
  'Web Design & Development': 'Web',
  'Mobile App Design':        'Mobile',
  'Brand Identity':           'Brand',
}

// Bento column spans in a 5-col grid (repeating pattern)
const SPANS = [3, 2, 2, 3, 3, 2]

type CardProps = {
  project: typeof WORK[number]
  index: number
  span: number
  onClick: () => void
}

function ProjectCard({ project, index, span, onClick }: CardProps) {
  return (
    <motion.div
      layout
      className="relative overflow-hidden rounded-2xl cursor-pointer group"
      style={{
        gridColumn: `span ${span}`,
        height: span === 3 ? 480 : 440,
      }}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: EXPO }}
      onClick={onClick}
    >
      {/* Photo */}
      <img
        src={project.image}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        loading="lazy"
      />

      {/* Tinted overlay using project colour */}
      <div
        className="absolute inset-0 opacity-60 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none"
        style={{ background: `linear-gradient(145deg, ${project.gradientFrom}ee, ${project.gradientTo}99)` }}
      />

      {/* Bottom fade */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

      {/* Top meta */}
      <div className="absolute top-7 left-7 right-7 flex items-center justify-between">
        <span className="text-[10.5px] text-white/30 font-body font-semibold tracking-[0.12em]">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="text-[10.5px] text-white/30 font-body tracking-[0.08em]">
          {project.year}
        </span>
      </div>

      {/* View hint — appears on hover */}
      <motion.div
        className="absolute inset-x-0 top-7 flex justify-center pointer-events-none"
        initial={{ opacity: 0, y: -4 }}
        whileHover={{ opacity: 1, y: 0 }}
      >
        <span className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-1.5 text-[10px] text-white/70 font-body font-semibold uppercase tracking-[0.12em]">
          View project ↗
        </span>
      </motion.div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-7">
        <p className="text-[10px] text-white/45 font-body font-semibold uppercase tracking-[0.14em] mb-3">
          {project.category}
        </p>
        <h3
          className="font-display font-extrabold tracking-[-0.04em] text-white leading-[0.93] mb-5 group-hover:text-lime transition-colors duration-300"
          style={{ fontSize: span === 3 ? 'clamp(1.8rem, 2.8vw, 2.6rem)' : 'clamp(1.5rem, 2.2vw, 2rem)' }}
        >
          {project.title}
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, span === 3 ? 4 : 3).map(tag => (
            <span
              key={tag}
              className="text-[10px] text-white/45 border border-white/12 rounded-full px-2.5 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Accent bottom-left bar on hover */}
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] bg-lime origin-left"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.35 }}
        style={{ width: '100%' }}
      />
    </motion.div>
  )
}

export default function WorkPage() {
  const [filter, setFilter] = useState<Filter>('All')
  const navigate = useNavigate()

  const filtered = filter === 'All'
    ? WORK
    : WORK.filter(p => CATEGORY_MAP[p.category] === filter)

  // When filtering, use uniform grid; when showing all, use bento spans
  const isAll = filter === 'All'

  return (
    <PageLayout>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative max-w-[1080px] mx-auto px-5 md:px-10 pt-14 md:pt-20 pb-12 md:pb-16 border-b border-studio-border overflow-hidden">

        {/* Decorative stroke "WORK." */}
        <div
          aria-hidden
          className="absolute right-[-1rem] top-[-1rem] pointer-events-none select-none font-display font-extrabold leading-[0.85] tracking-[-0.06em]"
          style={{
            fontSize: 'clamp(9rem, 18vw, 17rem)',
            WebkitTextStroke: '1.5px rgb(var(--lime) / 0.06)',
            color: 'transparent',
          }}
        >
          WORK.
        </div>

        <div className="relative">
          <motion.p
            className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55 }}
          >
            / Selected work
          </motion.p>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.h1
              className="font-display font-extrabold text-studio-cream leading-[0.93] tracking-[-0.04em]"
              style={{ fontSize: 'clamp(2.8rem, 5.5vw, 5.5rem)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EXPO }}
            >
              Projects we're<br />
              <span className="text-lime">proud of.</span>
            </motion.h1>

            {/* Stats */}
            <motion.div
              className="flex items-end gap-10 shrink-0 pb-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {[
                { value: `${WORK.length}`,   label: 'Total projects' },
                { value: '2026',             label: 'Active since'   },
              ].map(s => (
                <div key={s.label} className="text-right">
                  <p className="font-display font-extrabold text-[2.4rem] tracking-[-0.04em] text-studio-cream leading-none">{s.value}</p>
                  <p className="text-[10px] text-studio-muted mt-1 uppercase tracking-[0.1em]">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Filter tabs */}
          <motion.div
            className="flex flex-wrap gap-2 mt-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-[11px] font-body font-semibold uppercase tracking-[0.12em] px-5 py-2 rounded-full border transition-all duration-200 ${
                  filter === f
                    ? 'bg-lime text-studio-black border-lime'
                    : 'text-studio-muted border-studio-border hover:text-studio-cream hover:border-studio-muted'
                }`}
              >
                {f}
                {f !== 'All' && (
                  <span className="ml-1.5 text-[9px] opacity-60">
                    {WORK.filter(p => CATEGORY_MAP[p.category] === f).length}
                  </span>
                )}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Grid ─────────────────────────────────────────────────────────── */}
      <section className="max-w-[1080px] mx-auto px-5 md:px-10 py-10 md:py-14">
        <AnimatePresence mode="popLayout">
          {/* Bento grid when showing all, 2-col when filtered */}
          {isAll ? (
            <motion.div
              key="bento"
              className="hidden md:grid gap-4"
              style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {filtered.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  span={SPANS[i % SPANS.length]}
                  onClick={() => navigate(`/work/${project.id}`)}
                />
              ))}
            </motion.div>
          ) : null}

          {/* Mobile / filtered: 1-col stack */}
          <div
            key="stack"
            className={`flex flex-col gap-4 ${isAll ? 'md:hidden' : ''}`}
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                className="relative overflow-hidden rounded-2xl cursor-pointer group"
                style={{ height: 360 }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: EXPO }}
                onClick={() => navigate(`/work/${project.id}`)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 opacity-60 group-hover:opacity-50 transition-opacity duration-500"
                  style={{ background: `linear-gradient(145deg, ${project.gradientFrom}ee, ${project.gradientTo}99)` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute top-6 left-6 right-6 flex justify-between">
                  <span className="text-[10.5px] text-white/30 font-body font-semibold tracking-[0.12em]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[10.5px] text-white/30 font-body">{project.year}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-[10px] text-white/45 font-body font-semibold uppercase tracking-[0.14em] mb-2">{project.category}</p>
                  <h3 className="font-display font-extrabold text-[1.9rem] tracking-[-0.04em] text-white leading-none group-hover:text-lime transition-colors duration-300 mb-4">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="text-[10px] text-white/45 border border-white/12 rounded-full px-2.5 py-1">{tag}</span>
                    ))}
                  </div>
                </div>
                <motion.div
                  className="absolute bottom-0 left-0 h-[2px] bg-lime origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.35 }}
                  style={{ width: '100%' }}
                />
              </motion.div>
            ))}
          </div>
        </AnimatePresence>

        {/* Empty state */}
        {filtered.length === 0 && (
          <motion.div
            className="py-24 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-studio-muted text-[14px]">No projects in this category yet.</p>
          </motion.div>
        )}
      </section>

      {/* ── CTA strip ────────────────────────────────────────────────────── */}
      <section className="border-t border-studio-border">
        <div className="max-w-[1080px] mx-auto px-5 md:px-10 py-14 md:py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <p className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-3">/ Work with us</p>
            <h2
              className="font-display font-extrabold text-studio-cream tracking-[-0.04em] leading-[0.95]"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3.2rem)' }}
            >
              Your project could<br />live here next.
            </h2>
          </div>
          <a
            href="/#contact"
            className="shrink-0 inline-flex items-center gap-2 bg-lime text-studio-black font-display font-bold text-[13px] px-8 py-[14px] rounded-full hover:bg-white transition-colors duration-200"
          >
            Start a project →
          </a>
        </div>
      </section>

    </PageLayout>
  )
}
