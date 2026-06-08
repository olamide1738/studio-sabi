import { motion } from 'framer-motion'
import PageLayout from '../components/PageLayout'
import { BRAND } from '../lib/constants'

const SECTIONS = [
  {
    title: '1. Who we are',
    body: `Studio Sabi ("we", "us", "our") is a design and development studio registered in Lagos, Nigeria. Our website address is studiosabi.com. We can be reached at ${BRAND.email}.`,
  },
  {
    title: '2. What data we collect',
    body: `When you contact us via our contact form, we collect your name, email address, and the content of your message. We may also collect your IP address and basic device/browser information automatically through our analytics tools. We do not collect payment information directly. All transactions are handled by third-party payment processors.`,
  },
  {
    title: '3. How we use your data',
    body: `We use your data solely to respond to enquiries, improve our website, and understand how visitors interact with our content. We do not sell, rent, or trade your personal information with third parties for marketing purposes.`,
  },
  {
    title: '4. Cookies',
    body: `We use essential cookies to keep the site functioning correctly, and optional analytics cookies (such as those set by Google Analytics) to understand usage patterns. You can accept or decline non-essential cookies via the cookie banner when you first visit the site. See our Cookie Policy for full details.`,
  },
  {
    title: '5. Third-party services',
    body: `Our website may use third-party tools including Google Analytics, Vercel (hosting), and email delivery services. These providers may process your data in accordance with their own privacy policies. We encourage you to review those policies if you have concerns.`,
  },
  {
    title: '6. Data retention',
    body: `We retain enquiry data for up to 24 months. After this period, data is deleted unless we have an ongoing business relationship or a legal obligation to retain it.`,
  },
  {
    title: '7. Your rights',
    body: `Depending on your location, you may have rights including the right to access, correct, or delete your personal data; the right to object to processing; and the right to data portability. To exercise any of these rights, please email us at ${BRAND.email} and we'll respond within 30 days.`,
  },
  {
    title: '8. Security',
    body: `We take reasonable technical and organisational measures to protect your personal data. Our site is served over HTTPS, and we use industry-standard security practices. However, no method of transmission over the internet is 100% secure.`,
  },
  {
    title: '9. Changes to this policy',
    body: `We may update this Privacy Policy from time to time. When we do, we'll update the "last updated" date at the top of this page. Continued use of our website after changes constitutes your acceptance of the revised policy.`,
  },
  {
    title: '10. Contact',
    body: `If you have any questions about this Privacy Policy, please contact us at ${BRAND.email}.`,
  },
]

export default function PrivacyPolicy() {
  return (
    <PageLayout>
      <div className="max-w-[760px] mx-auto px-5 md:px-10 py-16 md:py-24">

        <motion.p className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          / Legal
        </motion.p>
        <motion.h1 className="font-display font-extrabold text-[2.8rem] tracking-[-0.04em] text-studio-cream mb-4" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          Privacy Policy
        </motion.h1>
        <motion.p className="text-[12px] text-studio-muted mb-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          Last updated: June 2025
        </motion.p>

        <div className="flex flex-col gap-12">
          {SECTIONS.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.04 }}>
              <h2 className="font-display font-bold text-[1.1rem] tracking-[-0.02em] text-studio-cream mb-3">{s.title}</h2>
              <p className="text-[13.5px] text-studio-muted leading-[1.9]">{s.body}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </PageLayout>
  )
}
