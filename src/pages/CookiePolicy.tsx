import { motion } from 'framer-motion'
import PageLayout from '../components/PageLayout'
import { BRAND } from '../lib/constants'

const CATEGORIES = [
  {
    name: 'Essential cookies',
    badge: 'Always active',
    badgeColor: 'bg-lime text-studio-black',
    desc: 'These cookies are necessary for the website to function and cannot be switched off. They are usually set in response to actions you make, such as setting your privacy preferences or filling in forms.',
    cookies: [
      { name: 'sabi-cookie-consent', purpose: 'Stores your cookie consent preference', duration: '1 year' },
      { name: 'sabi-theme', purpose: 'Stores your dark/light mode preference', duration: '1 year' },
    ],
  },
  {
    name: 'Analytics cookies',
    badge: 'Optional',
    badgeColor: 'bg-studio-s2 text-studio-muted',
    desc: 'These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. They help us improve the site over time.',
    cookies: [
      { name: '_ga', purpose: 'Google Analytics, distinguishes users', duration: '2 years' },
      { name: '_ga_*', purpose: 'Google Analytics, maintains session state', duration: '2 years' },
    ],
  },
  {
    name: 'Marketing cookies',
    badge: 'Not used',
    badgeColor: 'bg-studio-s2 text-studio-muted/50',
    desc: 'We do not currently use any marketing or advertising cookies on our website. We will update this policy if that changes.',
    cookies: [],
  },
]

export default function CookiePolicy() {
  return (
    <PageLayout>
      <div className="max-w-[760px] mx-auto px-5 md:px-10 py-16 md:py-24">

        <motion.p className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          / Legal
        </motion.p>
        <motion.h1 className="font-display font-extrabold text-[2.8rem] tracking-[-0.04em] text-studio-cream mb-4" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          Cookie Policy
        </motion.h1>
        <motion.p className="text-[12px] text-studio-muted mb-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          Last updated: June 2025
        </motion.p>

        <motion.div className="flex flex-col gap-3 text-[13.5px] text-studio-muted leading-[1.85] mb-16" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <p>Cookies are small text files stored on your device when you visit a website. This policy explains what cookies we use on studiosabi.com and why.</p>
          <p>You can manage your cookie preferences at any time by clicking "Cookie settings" in the footer, or by adjusting your browser settings.</p>
        </motion.div>

        <div className="flex flex-col gap-12">
          {CATEGORIES.map((cat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.07 }}>
              <div className="flex items-center gap-3 mb-3">
                <h2 className="font-display font-bold text-[1.15rem] tracking-[-0.025em] text-studio-cream">{cat.name}</h2>
                <span className={`text-[9.5px] font-semibold uppercase tracking-[0.1em] px-2.5 py-1 rounded-full ${cat.badgeColor}`}>{cat.badge}</span>
              </div>
              <p className="text-[13px] text-studio-muted leading-[1.85] mb-6">{cat.desc}</p>

              {cat.cookies.length > 0 && (
                <div className="border border-studio-border rounded-xl overflow-hidden">
                  <div className="grid grid-cols-3 gap-4 px-5 py-3 bg-studio-s1 border-b border-studio-border">
                    {['Cookie name', 'Purpose', 'Duration'].map(h => (
                      <span key={h} className="text-[10px] font-semibold uppercase tracking-[0.12em] text-studio-muted">{h}</span>
                    ))}
                  </div>
                  {cat.cookies.map((c, j) => (
                    <div key={j} className={`grid grid-cols-3 gap-4 px-5 py-4 ${j < cat.cookies.length - 1 ? 'border-b border-studio-border' : ''}`}>
                      <code className="text-[12px] text-lime font-mono">{c.name}</code>
                      <span className="text-[12.5px] text-studio-muted">{c.purpose}</span>
                      <span className="text-[12.5px] text-studio-muted">{c.duration}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div className="mt-16 pt-10 border-t border-studio-border" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <p className="text-[13px] text-studio-muted leading-[1.85]">
            Questions about our use of cookies? Email us at{' '}
            <a href={`mailto:${BRAND.email}`} className="text-lime hover:underline">{BRAND.email}</a>.
          </p>
        </motion.div>

      </div>
    </PageLayout>
  )
}
