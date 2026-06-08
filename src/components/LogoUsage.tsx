import { LOGO_VARIANTS, BRAND } from '../lib/constants'

export default function LogoUsage() {
  return (
    <section className="max-w-[1080px] mx-auto px-10 py-20 border-t border-studio-border">
      <p className="text-[10.5px] text-lime font-bold tracking-[0.12em] uppercase mb-2">
        Logo Usage
      </p>
      <h2 className="font-display font-extrabold text-[1.9rem] tracking-[-0.025em] text-studio-cream mb-10">
        Built to work everywhere.
      </h2>

      <div className="grid grid-cols-3 gap-[10px]">
        {LOGO_VARIANTS.map((variant) => (
          <div
            key={variant.id}
            className="rounded-2xl flex flex-col items-center justify-center gap-4 min-h-[140px] px-6 py-8"
            style={{ background: variant.bg }}
          >
            {/* Usage label */}
            <span
              className="self-start text-[10.5px] font-semibold tracking-[0.08em] uppercase"
              style={{ color: variant.wordColor, opacity: 0.5 }}
            >
              {variant.label}
            </span>

            {/* Logo lockup */}
            <div className="flex items-center gap-[10px]">
              {/* Mark */}
              <div
                className="w-[38px] h-[38px] rounded-[8px] flex items-center justify-center shrink-0 font-display font-extrabold text-[18px] leading-none"
                style={{ background: variant.markBg, color: variant.markText }}
              >
                S
              </div>
              {/* Wordmark */}
              <span
                className="font-display font-bold text-[17px] tracking-[-0.01em]"
                style={{ color: variant.wordColor }}
              >
                {BRAND.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
