import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SplitMark from '../components/SplitMark'

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

export default function NotFound() {
  return (
    <div className="min-h-screen bg-studio-black text-studio-cream font-body flex flex-col">

      {/* Nav */}
      <nav className="flex items-center justify-between px-10 py-[1.25rem] border-b border-studio-border">
        <Link to="/" className="flex items-center gap-[10px] no-underline">
          <SplitMark size={30} />
          <span className="font-display font-bold text-[15px] text-studio-cream">Studio Sabi</span>
        </Link>
      </nav>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-10 relative overflow-hidden">

        {/* Big 404 */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none font-display font-extrabold"
          style={{
            fontSize: 'clamp(12rem, 30vw, 30rem)',
            WebkitTextStroke: '1.5px rgba(202,255,71,0.07)',
            color: 'transparent',
            lineHeight: 1,
            letterSpacing: '-0.06em',
          }}
          aria-hidden
        >
          404
        </div>

        <motion.p
          className="text-[10.5px] text-lime font-bold tracking-[0.14em] uppercase mb-5 relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          / Page not found
        </motion.p>

        <motion.h1
          className="font-display font-extrabold text-[2.4rem] tracking-[-0.04em] text-studio-cream leading-tight mb-5 relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EXPO }}
        >
          This page doesn't exist.
        </motion.h1>

        <motion.p
          className="text-[13px] text-studio-muted max-w-[320px] leading-[1.85] mb-10 relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          Looks like this URL went on its own journey. Let's get you back somewhere useful.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: EXPO }}
          className="relative"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-lime text-studio-black font-display font-bold text-[13.5px] tracking-[-0.01em] px-7 py-[14px] rounded-full hover:bg-white transition-colors duration-200"
          >
            ← Back to home
          </Link>
        </motion.div>

      </div>
    </div>
  )
}
