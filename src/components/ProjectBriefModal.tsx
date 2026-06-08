import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useBriefModal } from '../lib/briefModal'
import { useSound } from '../lib/sound'
import { ArrowRight, ArrowLeft, Check } from './Icons'

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

const PROJECT_TYPES = ['Web Design & Dev', 'Mobile App', 'Brand Identity', 'Other']
const BUDGETS       = ['Under ₦500k', '₦500k – ₦2M', '₦2M – ₦5M', '₦5M+']
const TIMELINES     = ['Under 4 weeks', '1 – 3 months', '3 – 6 months', 'Flexible']

type Form = {
  projectType: string
  description: string
  budget: string
  timeline: string
  name: string
  email: string
}

const EMPTY: Form = { projectType: '', description: '', budget: '', timeline: '', name: '', email: '' }

const STEPS = [
  { num: 1, label: 'Project'  },
  { num: 2, label: 'Scope'    },
  { num: 3, label: 'Contact'  },
]

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  const { playClick } = useSound()
  return (
    <button
      type="button"
      onClick={() => { playClick(); onClick() }}
      className={`text-[12px] font-body font-medium border rounded-full px-4 py-2 transition-all duration-200 ${
        active
          ? 'bg-lime text-studio-black border-lime'
          : 'bg-transparent text-studio-muted border-studio-border hover:border-studio-muted hover:text-studio-cream'
      }`}
    >
      {label}
    </button>
  )
}

export default function ProjectBriefModal() {
  const { isOpen, closeModal } = useBriefModal()
  const { playClick, playSuccess } = useSound()

  const [step, setStep]       = useState(1)
  const [dir, setDir]         = useState(1)   // 1 = forward, -1 = back
  const [form, setForm]       = useState<Form>(EMPTY)
  const [done, setDone]       = useState(false)

  // Reset on open
  useEffect(() => {
    if (isOpen) { setStep(1); setDir(1); setForm(EMPTY); setDone(false) }
  }, [isOpen])

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  // Escape key
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal() }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [closeModal])

  const go = (next: number) => {
    setDir(next > step ? 1 : -1)
    setStep(next)
  }

  const set = (k: keyof Form) => (v: string) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    playSuccess()
    setDone(true)
  }

  const variants = {
    enter:  (d: number) => ({ x: d * 36, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:   (d: number) => ({ x: d * -36, opacity: 0 }),
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[400] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={closeModal} />

          {/* Panel */}
          <motion.div
            className="relative z-10 bg-studio-s1 border border-studio-border rounded-2xl w-full max-w-[540px] overflow-hidden"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1,    y: 0  }}
            exit={{    opacity: 0, scale: 0.97,  y: 10 }}
            transition={{ duration: 0.4, ease: EXPO }}
          >
            {done ? (
              /* ── Success ─────────────────────────────────────── */
              <motion.div
                className="flex flex-col items-center text-center p-10 gap-5"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0  }}
                transition={{ duration: 0.5, ease: EXPO }}
              >
                <div className="w-14 h-14 rounded-full bg-lime/10 border border-lime/30 flex items-center justify-center text-lime">
                  <Check size={22} />
                </div>
                <h3 className="font-display font-extrabold text-[1.6rem] tracking-[-0.03em] text-studio-cream">
                  Brief received!
                </h3>
                <p className="text-[13px] text-studio-muted leading-[1.8] max-w-[340px]">
                  We'll review your project details and come back to you within 24 hours.
                </p>
                <button
                  onClick={() => { playClick(); closeModal() }}
                  className="mt-2 inline-flex items-center gap-2 bg-lime text-studio-black font-display font-bold text-[12.5px] px-6 py-3 rounded-full hover:bg-white transition-colors duration-200"
                >
                  Back to site <ArrowRight size={13} />
                </button>
              </motion.div>
            ) : (
              <>
                {/* ── Header ─────────────────────────────────────── */}
                <div className="flex items-center justify-between px-7 pt-7 pb-5 border-b border-studio-border">
                  {/* Steps */}
                  <div className="flex items-center gap-1">
                    {STEPS.map(s => (
                      <div key={s.num} className="flex items-center gap-1">
                        <div className={`w-[22px] h-[22px] rounded-full flex items-center justify-center text-[10px] font-display font-bold transition-colors duration-300 ${
                          s.num < step  ? 'bg-lime text-studio-black' :
                          s.num === step ? 'bg-lime/20 text-lime border border-lime/40' :
                          'bg-studio-s2 text-studio-muted'
                        }`}>
                          {s.num < step ? <Check size={10} /> : s.num}
                        </div>
                        {s.num < STEPS.length && (
                          <div className={`w-8 h-[1px] transition-colors duration-300 ${step > s.num ? 'bg-lime/50' : 'bg-studio-border'}`} />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Close */}
                  <button
                    onClick={() => { playClick(); closeModal() }}
                    className="text-[11px] font-body font-semibold uppercase tracking-[0.12em] text-studio-muted hover:text-studio-cream transition-colors duration-200 border border-studio-border rounded-full px-3 py-1.5"
                  >
                    Close
                  </button>
                </div>

                {/* ── Step content ────────────────────────────────── */}
                <div className="px-7 py-7 min-h-[320px]">
                  <AnimatePresence mode="wait" custom={dir}>
                    {step === 1 && (
                      <motion.div key="step1" custom={dir} variants={variants} initial="enter" animate="center" exit="exit"
                        transition={{ duration: 0.28, ease: EXPO }}>
                        <p className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-2">Step 1 of 3</p>
                        <h3 className="font-display font-extrabold text-[1.4rem] tracking-[-0.03em] text-studio-cream mb-6">
                          What are you building?
                        </h3>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {PROJECT_TYPES.map(t => (
                            <Chip key={t} label={t} active={form.projectType === t} onClick={() => set('projectType')(t)} />
                          ))}
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-body font-semibold uppercase tracking-[0.14em] text-studio-muted">
                            Briefly describe the project
                          </label>
                          <textarea
                            rows={3}
                            placeholder="We're building a fintech app that helps Nigerians save..."
                            value={form.description}
                            onChange={e => set('description')(e.target.value)}
                            className="bg-studio-s2 border border-studio-border rounded-xl px-4 py-3 text-[13px] font-body text-studio-cream placeholder-studio-muted/40 focus:outline-none focus:border-lime/40 transition-colors duration-200 resize-none"
                          />
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div key="step2" custom={dir} variants={variants} initial="enter" animate="center" exit="exit"
                        transition={{ duration: 0.28, ease: EXPO }}>
                        <p className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-2">Step 2 of 3</p>
                        <h3 className="font-display font-extrabold text-[1.4rem] tracking-[-0.03em] text-studio-cream mb-6">
                          Budget & timeline
                        </h3>
                        <div className="flex flex-col gap-5">
                          <div>
                            <p className="text-[10px] font-body font-semibold uppercase tracking-[0.14em] text-studio-muted mb-3">
                              Budget range
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {BUDGETS.map(b => (
                                <Chip key={b} label={b} active={form.budget === b} onClick={() => set('budget')(b)} />
                              ))}
                            </div>
                          </div>
                          <div>
                            <p className="text-[10px] font-body font-semibold uppercase tracking-[0.14em] text-studio-muted mb-3">
                              Desired timeline
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {TIMELINES.map(t => (
                                <Chip key={t} label={t} active={form.timeline === t} onClick={() => set('timeline')(t)} />
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div key="step3" custom={dir} variants={variants} initial="enter" animate="center" exit="exit"
                        transition={{ duration: 0.28, ease: EXPO }}>
                        <p className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-2">Step 3 of 3</p>
                        <h3 className="font-display font-extrabold text-[1.4rem] tracking-[-0.03em] text-studio-cream mb-6">
                          How do we reach you?
                        </h3>
                        <form id="brief-form" onSubmit={handleSubmit} className="flex flex-col gap-4">
                          {[
                            { key: 'name',  label: 'Your name',  placeholder: 'Ada Okonkwo',       type: 'text'  },
                            { key: 'email', label: 'Your email', placeholder: 'ada@company.com',   type: 'email' },
                          ].map(({ key, label, placeholder, type }) => (
                            <div key={key} className="flex flex-col gap-1.5">
                              <label className="text-[10px] font-body font-semibold uppercase tracking-[0.14em] text-studio-muted">
                                {label}
                              </label>
                              <input
                                required
                                type={type}
                                placeholder={placeholder}
                                value={form[key as keyof Form]}
                                onChange={e => set(key as keyof Form)(e.target.value)}
                                className="bg-studio-s2 border border-studio-border rounded-xl px-4 py-3 text-[13px] font-body text-studio-cream placeholder-studio-muted/40 focus:outline-none focus:border-lime/40 transition-colors duration-200"
                              />
                            </div>
                          ))}
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* ── Footer nav ──────────────────────────────────── */}
                <div className="px-7 pb-7 flex items-center justify-between">
                  {step > 1 ? (
                    <button
                      onClick={() => { playClick(); go(step - 1) }}
                      className="inline-flex items-center gap-2 text-[12px] font-body font-semibold text-studio-muted hover:text-studio-cream transition-colors duration-200"
                    >
                      <ArrowLeft size={12} /> Back
                    </button>
                  ) : <div />}

                  {step < 3 ? (
                    <button
                      onClick={() => { playClick(); go(step + 1) }}
                      disabled={step === 1 && !form.projectType}
                      className="inline-flex items-center gap-2 bg-lime text-studio-black font-display font-bold text-[12.5px] px-6 py-3 rounded-full hover:bg-white transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Next <ArrowRight size={13} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      form="brief-form"
                      className="inline-flex items-center gap-2 bg-lime text-studio-black font-display font-bold text-[12.5px] px-6 py-3 rounded-full hover:bg-white transition-colors duration-200"
                    >
                      Send brief <ArrowRight size={13} />
                    </button>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
