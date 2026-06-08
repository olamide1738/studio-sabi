import { motion } from 'framer-motion'
import { SERVICES } from '../lib/constants'

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

function ArrowButton() {
  return (
    <div className="w-11 h-11 rounded-full bg-[#111111] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-lime">
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className="transition-colors duration-200 group-hover:[&_path]:stroke-[#111]"
      >
        <path
          d="M3 8h10M9 4l4 4-4 4"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

export default function Services() {
  return (
    <section
      id="services"
      style={{ background: 'rgb(var(--services-bg))' }}
      className="py-16 md:py-24"
    >
      <div className="max-w-[1080px] mx-auto px-5 md:px-10">

        {/* Header */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 md:mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EXPO }}
        >
          <div>
            <p className="text-[10.5px] text-[#111111]/40 font-bold tracking-[0.14em] uppercase mb-2">
              / Services
            </p>
            <h2
              className="font-display font-extrabold tracking-[-0.035em] text-[#111111] leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)' }}
            >
              Built to last,<br />shipped to impress.
            </h2>
          </div>
          <p className="text-[13px] text-[#111111]/40 max-w-none sm:max-w-[220px] text-left sm:text-right leading-[1.7]">
            Every deliverable is crafted with intention. No half-measures.
          </p>
        </motion.div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((svc, i) => (
            <motion.div
              key={svc.id}
              className="bg-white rounded-2xl overflow-hidden flex flex-col justify-between group cursor-pointer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EXPO }}
            >
              {/* Image header */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/20" />
                {svc.badge && (
                  <span className="absolute top-4 left-4 text-[9.5px] font-body font-bold uppercase tracking-[0.14em] bg-lime text-studio-black px-2.5 py-1 rounded-full">
                    {svc.badge}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-7 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-[10.5px] text-[#111111]/30 font-semibold tracking-[0.1em] mb-4">
                    {svc.number}
                  </p>
                  <h3 className="font-display font-bold text-[1.1rem] tracking-[-0.025em] text-[#111111] leading-[1.25] mb-3">
                    {svc.title}
                  </h3>
                  <p className="text-[12.5px] text-[#111111]/50 leading-[1.75]">
                    {svc.description}
                  </p>
                </div>

                <div className="flex items-end justify-between mt-7">
                  <div className="flex flex-wrap gap-[6px]">
                    {svc.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] text-[#111111]/40 border border-[#111111]/10 rounded-full px-[9px] py-[3px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ArrowButton />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
