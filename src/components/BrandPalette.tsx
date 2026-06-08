import { PALETTE } from '../lib/constants'

export default function BrandPalette() {
  return (
    <section className="max-w-[1080px] mx-auto px-10 py-20 border-t border-studio-border">
      <p className="text-[10.5px] text-lime font-bold tracking-[0.12em] uppercase mb-2">
        Brand Colours
      </p>
      <h2 className="font-display font-extrabold text-[1.9rem] tracking-[-0.025em] text-studio-cream mb-10">
        The Studio Sabi palette.
      </h2>

      <div className="grid grid-cols-5 gap-[10px]">
        {PALETTE.map(({ name, hex, borderOnDark }) => (
          <div
            key={name}
            className="rounded-xl overflow-hidden border border-studio-border"
          >
            {/* Colour block */}
            <div
              className={`h-20 ${borderOnDark ? 'border-b border-studio-border' : ''}`}
              style={{ background: hex }}
            />
            {/* Meta */}
            <div className="bg-studio-s1 px-3 py-[10px]">
              <p className="text-[12px] font-semibold text-studio-cream">{name}</p>
              <p className="text-[10px] text-studio-muted font-mono tracking-[0.04em] mt-[2px]">
                {hex}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
