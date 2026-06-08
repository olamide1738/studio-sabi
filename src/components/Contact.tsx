import { motion } from 'framer-motion'
import { useState, useEffect, useCallback } from 'react'
import { BRAND } from '../lib/constants'
import { useToast } from './Toast'
import { useSound } from '../lib/sound'
import { useBriefModal } from '../lib/briefModal'
import { ArrowRight, ArrowUpRight, Check } from './Icons'

function useCalendly() {
  useEffect(() => {
    if (document.querySelector('[data-calendly-css]')) return
    const link = document.createElement('link')
    link.rel  = 'stylesheet'
    link.href = 'https://assets.calendly.com/assets/external/widget.css'
    link.dataset.calendlyCss = '1'
    document.head.appendChild(link)

    const script = document.createElement('script')
    script.src   = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.head.appendChild(script)
  }, [])

  return useCallback(() => {
    // Replace with your actual Calendly URL
    const url = 'https://calendly.com/studio-sabi/discovery'
    const w = window as any
    if (w.Calendly) {
      w.Calendly.initPopupWidget({ url })
    } else {
      window.open(url, '_blank', 'noopener')
    }
  }, [])
}

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

const SERVICES = ['Web Design & Dev', 'Mobile App', 'Brand Identity', 'Not sure yet']

export default function Contact() {
  const toast = useToast()
  const { playClick, playSuccess } = useSound()
  const { openModal } = useBriefModal()
  const openCalendly = useCalendly()
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    playSuccess()
    setSent(true)
    toast.show('Message sent! We\'ll be in touch soon.')
  }

  const copyEmail = () => {
    playClick()
    navigator.clipboard.writeText(BRAND.email)
    toast.show('Email copied to clipboard!')
  }

  return (
    <section id="contact" className="border-t border-studio-border py-16 md:py-24">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-10 md:gap-20 items-start">

        {/* Left — info */}
        <div>
          <motion.p
            className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            / Let's talk
          </motion.p>

          <motion.h2
            className="font-display font-extrabold text-[2.2rem] tracking-[-0.035em] text-studio-cream leading-tight mb-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: EXPO }}
          >
            Got a project?<br />Let's talk.
          </motion.h2>

          <motion.p
            className="text-[13px] text-studio-muted leading-[1.85] mb-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We take on a limited number of projects per quarter so we can give each one the attention it deserves. Reach out early.
          </motion.p>

          {/* Email */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-studio-muted mb-2">Email us directly</p>
            <button
              onClick={copyEmail}
              className="group flex items-center gap-3 text-[14px] font-body text-studio-cream hover:text-lime transition-colors duration-200"
            >
              {BRAND.email}
              <span className="text-[10px] text-studio-muted group-hover:text-lime transition-colors duration-200 uppercase tracking-[0.1em]">
                <span className="flex items-center gap-1">Copy <ArrowUpRight size={10} /></span>
              </span>
            </button>
          </motion.div>

          {/* Calendly + Brief CTA */}
          <motion.div
            className="mt-10 flex flex-col gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.38 }}
          >
            <button
              onClick={() => { playClick(); openCalendly() }}
              className="inline-flex items-center gap-2 w-full justify-center bg-studio-s1 border border-studio-border text-studio-cream font-display font-bold text-[12.5px] px-5 py-3 rounded-full hover:border-lime/50 hover:text-lime transition-colors duration-200"
            >
              Book a discovery call
              <ArrowUpRight size={12} />
            </button>
            <button
              onClick={() => { playClick(); openModal() }}
              className="inline-flex items-center gap-2 w-full justify-center bg-lime text-studio-black font-display font-bold text-[12.5px] px-5 py-3 rounded-full hover:bg-white transition-colors duration-200"
            >
              Start project brief
              <ArrowRight size={13} />
            </button>
          </motion.div>

          {/* Availability */}
          <motion.div
            className="mt-8 flex items-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span className="w-2 h-2 rounded-full bg-lime animate-blink" />
            <span className="text-[11px] font-body font-semibold uppercase tracking-[0.14em] text-studio-muted">
              Currently open for projects
            </span>
          </motion.div>
        </div>

        {/* Right — form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.15, ease: EXPO }}
        >
          {sent ? (
            <div className="flex flex-col items-start gap-4 py-10">
              <div className="w-12 h-12 rounded-full bg-lime/10 border border-lime/30 flex items-center justify-center text-lime">
                <Check size={18} />
              </div>
              <h3 className="font-display font-bold text-[1.4rem] tracking-[-0.02em] text-studio-cream">
                Got it! We'll be in touch.
              </h3>
              <p className="text-[13px] text-studio-muted leading-[1.8]">
                We'll review your message and get back to you within 24 hours.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-2 text-[11px] font-body font-semibold uppercase tracking-[0.12em] text-studio-muted hover:text-studio-cream transition-colors duration-200"
              >
                <span className="flex items-center gap-1.5">Send another <ArrowRight size={11} /></span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'name',  label: 'Your name',  type: 'text',  placeholder: 'Ada Okonkwo' },
                  { key: 'email', label: 'Your email', type: 'email', placeholder: 'ada@company.com' },
                ].map(({ key, label, type, placeholder }) => (
                  <div key={key} className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-body font-semibold uppercase tracking-[0.14em] text-studio-muted">
                      {label}
                    </label>
                    <input
                      required
                      type={type}
                      placeholder={placeholder}
                      value={form[key as keyof typeof form]}
                      onChange={set(key as keyof typeof form)}
                      className="bg-studio-s1 border border-studio-border rounded-xl px-4 py-3 text-[13px] font-body text-studio-cream placeholder-studio-muted/40 focus:outline-none focus:border-lime/40 transition-colors duration-200"
                    />
                  </div>
                ))}
              </div>

              {/* Service selector */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-body font-semibold uppercase tracking-[0.14em] text-studio-muted">
                  What do you need?
                </label>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setForm(f => ({ ...f, service: s }))}
                      className={`text-[11.5px] font-body font-medium border rounded-full px-4 py-2 transition-colors duration-200 ${
                        form.service === s
                          ? 'bg-lime text-studio-black border-lime'
                          : 'bg-transparent text-studio-muted border-studio-border hover:border-studio-muted'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-body font-semibold uppercase tracking-[0.14em] text-studio-muted">
                  Tell us about the project
                </label>
                <textarea
                  rows={5}
                  placeholder="We're building a fintech app and need design + dev..."
                  value={form.message}
                  onChange={set('message')}
                  className="bg-studio-s1 border border-studio-border rounded-xl px-4 py-3 text-[13px] font-body text-studio-cream placeholder-studio-muted/40 focus:outline-none focus:border-lime/40 transition-colors duration-200 resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="mt-1 self-start bg-lime text-studio-black font-display font-bold text-[13px] tracking-[-0.01em] px-7 py-[13px] rounded-full hover:bg-white transition-colors duration-200"
              >
                <span className="flex items-center gap-2">Send message <ArrowRight size={13} /></span>
              </button>
            </form>
          )}
        </motion.div>

      </div>
    </section>
  )
}
