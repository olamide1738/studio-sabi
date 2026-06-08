import { motion } from 'framer-motion'
import PageLayout from '../components/PageLayout'

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

const SERVICES = [
  {
    num: '01', title: 'Web Design & Development',
    tagline: 'From zero to shipped in weeks, not months.',
    desc: 'We design and build fast, beautiful websites and web apps using Next.js, React, and Tailwind. Every project is fully custom. No templates, no page builders. We handle everything from UX research and UI design through to production deployment.',
    includes: ['UX Research & Wireframes', 'UI Design in Figma', 'Next.js / React Development', 'CMS Integration', 'Performance Optimisation', 'SEO Setup', 'Deployment & Handoff'],
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=900&auto=format&fit=crop&q=80',
  },
  {
    num: '02', title: 'Mobile App Development',
    tagline: 'Cross-platform apps that feel native.',
    desc: 'iOS and Android apps built with React Native and Expo. We focus on performance and UX. The app should feel like it belongs on the platform, not like a website stuffed into a phone. From MVP to full product.',
    includes: ['Product Strategy & Scoping', 'UI/UX Design', 'React Native Development', 'API Integration', 'App Store Submission', 'Push Notifications', 'Analytics Integration'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&auto=format&fit=crop&q=80',
  },
  {
    num: '03', title: 'Brand Identity & Strategy',
    tagline: 'A brand that means something is a brand that sells.',
    desc: 'Deep brand strategy before a single visual is made: positioning, naming, tone of voice, messaging hierarchy. Then we build the complete visual identity on top of that foundation — so your brand looks right and says the right thing.',
    includes: ['Brand Audit & Positioning', 'Naming & Tagline', 'Tone of Voice Guide', 'Logo Design', 'Colour & Typography System', 'Brand Guidelines PDF', 'Social Media & Launch Kit'],
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=900&auto=format&fit=crop&q=80',
  },
  {
    num: '04', title: 'Pitch Deck Design',
    tagline: 'First impressions that close rounds.',
    desc: 'Investor-grade pitch decks that tell your story with clarity and conviction. We handle structure, narrative, and visual design — ensuring every slide earns its place and keeps an investor reading all the way to the ask.',
    includes: ['Story Structure & Narrative', 'Slide Design in Figma', 'Investor-Grade Visuals', 'Charts & Data Visualisation', 'Multiple Format Exports (PDF, PPT, Slides)', 'Revision Rounds', 'Speaker Notes'],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&auto=format&fit=crop&q=80',
  },
  {
    num: '05', title: 'Dashboards & Internal Tools',
    tagline: 'Complex data, made obvious.',
    desc: 'Custom admin panels, analytics dashboards, and internal ops tools for teams that have outgrown spreadsheets. We design for clarity first — because if your team can\'t read the data at a glance, the dashboard is failing.',
    includes: ['UX Research & Information Architecture', 'UI Design in Figma', 'React / Next.js Development', 'Data Visualisation (Charts, Tables, Maps)', 'Role-Based Access Control', 'API & Database Integration', 'Deployment & Documentation'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=80',
  },
  {
    num: '06', title: 'Conversion Optimisation',
    tagline: 'Turn existing traffic into revenue.',
    desc: 'We audit your site or app, identify exactly where users drop off, and redesign the critical flows — landing pages, signup funnels, checkout — to convert more of your existing traffic. No new ads required.',
    includes: ['UX Audit & Heatmap Analysis', 'Funnel Mapping & Drop-Off Report', 'Landing Page Redesign', 'A/B Test Design & Setup', 'Copy Review & Improvements', 'Analytics & Goal Tracking Setup', 'Monthly Performance Report'],
    image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=900&auto=format&fit=crop&q=80',
  },
]

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, delay, ease: EXPO }}>
      {children}
    </motion.div>
  )
}

export default function ServicesPage() {
  return (
    <PageLayout>

      {/* Header */}
      <section className="max-w-[1080px] mx-auto px-5 md:px-10 py-12 md:py-20 border-b border-studio-border">
        <FadeIn>
          <p className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-4">/ Services</p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h1 className="font-display font-extrabold tracking-[-0.04em] text-studio-cream" style={{ fontSize: 'clamp(2.8rem, 5vw, 5rem)' }}>
            What we do.
          </h1>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="text-[14px] text-studio-muted leading-[1.85] max-w-[480px] mt-6">
            Six services. Each one delivered with the same standard of craft, clarity, and execution. No upsells, no bloat.
          </p>
        </FadeIn>
      </section>

      {/* Services */}
      {SERVICES.map((svc, i) => (
        <section key={svc.num} className="border-b border-studio-border">
          <div className="max-w-[1080px] mx-auto px-5 md:px-10 py-12 md:py-20">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-8 md:gap-16 items-start">
              <div>
                <FadeIn delay={0.05}>
                  <span className="text-[10.5px] text-studio-muted font-semibold tracking-[0.1em]">{svc.num}</span>
                  <h2 className="font-display font-extrabold text-[2rem] tracking-[-0.035em] text-studio-cream leading-tight mt-3 mb-5">{svc.title}</h2>
                  <p className="text-[12px] text-lime font-semibold uppercase tracking-[0.12em] mb-4">{svc.tagline}</p>
                </FadeIn>

                {/* Service image */}
                <FadeIn delay={0.15}>
                  <div className="relative h-52 rounded-2xl overflow-hidden mt-6">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/30 rounded-2xl" />
                  </div>
                </FadeIn>
              </div>

              <div>
                <FadeIn delay={0.2}>
                  <p className="text-[13.5px] text-studio-muted leading-[1.85] mb-8">{svc.desc}</p>
                </FadeIn>
                <FadeIn delay={0.28}>
                  <p className="text-[10.5px] text-studio-muted/60 font-semibold uppercase tracking-[0.14em] mb-4">What's included</p>
                  <div className="flex flex-col gap-3">
                    {svc.includes.map((item, j) => (
                      <div key={j} className="flex items-center gap-3 text-[13px] text-studio-cream">
                        <span className="w-[5px] h-[5px] rounded-full bg-lime shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </FadeIn>
                <FadeIn delay={0.38}>
                  <a href="/#contact" className="inline-flex items-center gap-2 mt-10 bg-lime text-studio-black font-display font-bold text-[12.5px] px-6 py-3 rounded-full hover:bg-white transition-colors duration-200">
                    Get a quote →
                  </a>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>
      ))}

    </PageLayout>
  )
}
