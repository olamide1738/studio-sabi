import { Link } from 'react-router-dom'
import { BRAND } from '../lib/constants'
import SplitMark from './SplitMark'

export default function Footer() {
  return (
    <footer className="border-t border-studio-border">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          {/* Logo + copy */}
          <div className="flex items-center gap-3">
            <SplitMark size={26} />
            <span className="text-[12.5px] text-studio-muted">
              © {BRAND.year} {BRAND.name} · {BRAND.location}
            </span>
          </div>

          {/* Availability pill */}
          <div className="flex items-center gap-[7px] bg-studio-s2 border border-studio-border rounded-pill px-[15px] py-[7px] text-[12.5px] text-studio-muted">
            <span className="w-[6px] h-[6px] rounded-full bg-[#4ADE80] shrink-0" aria-hidden />
            Available for projects
          </div>
        </div>

        {/* Legal links */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-5 pt-5 border-t border-studio-border">
          {[
            { label: 'Privacy Policy', to: '/privacy' },
            { label: 'Cookie Policy',  to: '/cookies' },
            { label: 'About',          to: '/about'   },
            { label: 'Work',           to: '/work'    },
            { label: 'Services',       to: '/services'},
          ].map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className="text-[11px] font-body text-studio-muted/50 hover:text-studio-muted transition-colors duration-200"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
