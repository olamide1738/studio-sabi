export default function BrandTypography() {
  return (
    <section className="max-w-[1080px] mx-auto px-10 py-20 border-t border-studio-border">
      <p className="text-[10.5px] text-lime font-bold tracking-[0.12em] uppercase mb-2">
        Typography
      </p>
      <h2 className="font-display font-extrabold text-[1.9rem] tracking-[-0.025em] text-studio-cream mb-10">
        Two fonts. Maximum impact.
      </h2>

      <div className="grid grid-cols-2 gap-[10px]">
        {/* Display font */}
        <div className="bg-studio-s1 border border-studio-border rounded-2xl p-8">
          <p className="text-[10.5px] text-studio-muted tracking-[0.08em] uppercase font-semibold mb-4">
            Display — Syne
          </p>
          <p className="font-display font-extrabold text-[2.8rem] leading-none tracking-[-0.04em] text-studio-cream">
            Studio<br />
            <span className="text-lime">Sabi.</span>
          </p>
          <div className="mt-5 pt-3 border-t border-studio-border font-mono text-[10px] text-studio-muted2 leading-[1.8] tracking-[0.03em]">
            Family: Syne<br />
            Weight: 800 ExtraBold<br />
            Use: Headlines · Logo · Display labels
          </div>
        </div>

        {/* Body font */}
        <div className="bg-studio-s1 border border-studio-border rounded-2xl p-8">
          <p className="text-[10.5px] text-studio-muted tracking-[0.08em] uppercase font-semibold mb-4">
            Body — Outfit
          </p>
          <p className="font-body text-[14.5px] text-studio-muted leading-[1.75]">
            We build digital products that slap. Clean code, intentional design — every pixel earns its place. From Lagos to your screen, we deliver with precision.
          </p>
          <p className="font-body text-[14.5px] text-[#888882] font-semibold mt-4">
            We Sabi. You show.
          </p>
          <div className="mt-5 pt-3 border-t border-studio-border font-mono text-[10px] text-studio-muted2 leading-[1.8] tracking-[0.03em]">
            Family: Outfit<br />
            Weights: 400 Regular · 500 Medium · 600 SemiBold<br />
            Use: Body copy · UI text · Descriptions
          </div>
        </div>
      </div>
    </section>
  )
}
