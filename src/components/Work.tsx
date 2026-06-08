import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { WORK } from '../lib/constants'

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

const FILTERS = ['All', 'Web', 'Mobile', 'Brand'] as const
type Filter = typeof FILTERS[number]

const CATEGORY_MAP: Record<string, Filter> = {
  'Web Design & Development': 'Web',
  'Mobile App Design':        'Mobile',
  'Brand Identity':           'Brand',
}

export default function Work() {
  const [filter, setFilter] = useState<Filter>('All')
  const navigate = useNavigate()

  const filtered = filter === 'All'
    ? WORK
    : WORK.filter(p => CATEGORY_MAP[p.category] === filter)

  return (
    <section id="work" className="border-t border-studio-border py-16 md:py-24">
      {/* Header */}
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 mb-8 md:mb-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6 sm:mb-8">
          <div>
            <p className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-2">
              / Selected Work
            </p>
            <h2 className="font-display font-extrabold text-[2.2rem] tracking-[-0.035em] text-studio-cream">
              Projects we're proud of.
            </h2>
          </div>
          <span className="text-[11px] text-studio-muted font-semibold uppercase tracking-[0.12em]">
            2023 – 2025
          </span>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-[11px] font-body font-semibold uppercase tracking-[0.12em] px-4 py-2 rounded-full border transition-colors duration-200 ${
                filter === f
                  ? 'bg-lime text-studio-black border-lime'
                  : 'text-studio-muted border-studio-border hover:text-studio-cream hover:border-studio-muted'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 flex flex-col gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              className="relative w-full overflow-hidden rounded-2xl cursor-pointer group h-[280px] sm:h-[360px] md:h-[420px]"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{    opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: EXPO }}
              onClick={() => navigate(`/work/${project.id}`)}
            >
              {/* Background */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                loading="lazy"
              />
              <div
                className="absolute inset-0 opacity-60 group-hover:opacity-50 transition-opacity duration-500"
                style={{ background: `linear-gradient(135deg, ${project.gradientFrom}ee, ${project.gradientTo}99)` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              {/* Index + year */}
              <div className="absolute top-8 left-8 text-[11px] text-white/30 font-body font-semibold tracking-[0.1em]">
                0{i + 1}
              </div>
              <div className="absolute top-8 right-8 text-[11px] text-white/30 font-body tracking-[0.08em]">
                {project.year}
              </div>

              {/* View hint */}
              <motion.div
                className="absolute top-8 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-2 text-[10.5px] text-white/70 font-body font-semibold uppercase tracking-[0.1em] whitespace-nowrap"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                View project ↗
              </motion.div>

              {/* Text overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="text-[10.5px] text-white/50 font-body font-semibold uppercase tracking-[0.14em] mb-3">
                  {project.category}
                </p>
                <h3 className="font-display font-extrabold text-[2.2rem] tracking-[-0.03em] text-white mb-4 leading-none group-hover:text-lime transition-colors duration-300">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10.5px] text-white/55 border border-white/15 rounded-full px-[10px] py-[4px]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}
