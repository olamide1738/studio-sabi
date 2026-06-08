import { motion } from 'framer-motion'

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

const STEPS = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'We start by listening. Deep-dive calls, competitor research, and user flow mapping so we understand your goals, your audience, and what "done" actually looks like.',
    tags: ['Kickoff Call', 'Research', 'User Mapping', 'Scope Doc'],
  },
  {
    num: '02',
    title: 'Design',
    desc: 'Wireframes first, then high-fidelity UI. We design in Figma with your team in the loop at every stage. No surprises, no "big reveal" moments.',
    tags: ['Figma', 'Wireframes', 'UI Design', 'Prototype'],
  },
  {
    num: '03',
    title: 'Build',
    desc: 'Clean, production-grade code. We ship in two-week sprints, with a staging environment you can review before anything goes live.',
    tags: ['Next.js', 'React', 'TypeScript', 'Staging Review'],
  },
  {
    num: '04',
    title: 'Launch',
    desc: 'Deployment, QA, and handoff. All handled. Post-launch, we stick around for 30 days to squash any edge cases. Your success is our portfolio.',
    tags: ['QA', 'Deployment', '30-day Support', 'Handoff'],
  },
]

export default function Process() {
  return (
    <section id="process" className="border-t border-studio-border py-16 md:py-24">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-10 md:mb-16">
          <div>
            <p className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-2">
              / How we work
            </p>
            <h2 className="font-display font-extrabold text-[2.2rem] tracking-[-0.035em] text-studio-cream">
              Our process.
            </h2>
          </div>
          <p className="text-[13px] text-studio-muted max-w-none sm:max-w-[240px] text-left sm:text-right leading-[1.7]">
            Four steps. No fluff.<br />Just execution.
          </p>
        </div>

        {/* Steps */}
        <div className="flex flex-col">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              className="grid grid-cols-[40px_1fr] md:grid-cols-[80px_1fr_1fr] gap-x-4 gap-y-3 md:gap-10 py-8 md:py-10 border-t border-studio-border items-start group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: EXPO }}
            >
              {/* Number */}
              <span className="font-display font-extrabold text-[1.6rem] md:text-[2.5rem] tracking-[-0.04em] text-studio-muted/40 leading-none pt-1">
                {step.num}
              </span>

              {/* Title */}
              <h3 className="font-display font-extrabold text-[1.3rem] md:text-[1.6rem] tracking-[-0.03em] text-studio-cream leading-tight group-hover:text-lime transition-colors duration-300">
                {step.title}
              </h3>

              {/* Description + tags */}
              <div className="col-start-2 md:col-auto">
                <p className="text-[13.5px] text-studio-muted leading-[1.8] mb-5">
                  {step.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {step.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-[10.5px] text-studio-muted/60 border border-studio-border rounded-full px-3 py-[3px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
