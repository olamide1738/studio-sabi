import { motion } from 'framer-motion'

const CLIENTS = [
  'Payday Finance',
  'Kudi Mobile',
  'Lagos Creatives',
  'Trove Invest',
  'Paystack',
  'Flutterwave',
  'Cowrywise',
  'Piggyvest',
]

export default function Clients() {
  return (
    <section className="border-t border-studio-border py-14">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10">

        <motion.p
          className="text-[10.5px] text-studio-muted font-semibold uppercase tracking-[0.16em] mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Trusted by teams across Africa
        </motion.p>

        <div className="flex flex-wrap items-center gap-x-10 gap-y-5">
          {CLIENTS.map((name, i) => (
            <motion.span
              key={name}
              className="font-display font-bold text-[1.05rem] tracking-[-0.02em] text-studio-cream/20 hover:text-studio-cream/50 transition-colors duration-300 cursor-default select-none"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              {name}
            </motion.span>
          ))}
        </div>

      </div>
    </section>
  )
}
