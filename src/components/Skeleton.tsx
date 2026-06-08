// Base shimmer block — composes into page skeletons below
export function Sk({ className = '' }: { className?: string }) {
  return <div className={`skeleton ${className}`} />
}

// ── Project page skeleton ─────────────────────────────────────────────────────
export function ProjectPageSkeleton() {
  return (
    <div className="min-h-screen bg-studio-black pt-16">

      {/* Hero */}
      <Sk className="h-[70vh] min-h-[480px] rounded-none" />

      {/* Overview */}
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 py-16 md:py-24 border-b border-studio-border">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-10 md:gap-20">
          <div className="flex flex-col gap-5">
            <Sk className="h-3 w-20" />
            <Sk className="h-4 w-28 mt-2" />
            <Sk className="h-4 w-20" />
            <Sk className="h-4 w-24" />
          </div>
          <div className="flex flex-col gap-3">
            <Sk className="h-6 w-full" />
            <Sk className="h-6 w-[90%]" />
            <Sk className="h-6 w-[80%]" />
            <div className="pt-3" />
            <Sk className="h-4 w-full" />
            <Sk className="h-4 w-[85%]" />
            <Sk className="h-4 w-[70%]" />
          </div>
        </div>
      </div>

      {/* Scope of work */}
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 py-16 md:py-24 border-b border-studio-border">
        <Sk className="h-3 w-36 mb-4" />
        <Sk className="h-10 w-52 mb-14" />
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-6 py-5 border-t border-studio-border">
            <Sk className="h-5 w-8 shrink-0" />
            <Sk className="h-5 w-48" />
          </div>
        ))}
      </div>

      {/* Next project */}
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 py-16 md:py-24 border-b border-studio-border">
        <Sk className="h-3 w-28 mb-8" />
        <Sk className="w-full h-[260px] md:h-[340px]" />
      </div>

      {/* CTA */}
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 py-16 md:py-20 flex items-center justify-between">
        <div className="flex flex-col gap-3">
          <Sk className="h-8 w-64" />
          <Sk className="h-4 w-44" />
        </div>
        <Sk className="h-12 w-40 rounded-full" />
      </div>
    </div>
  )
}

// ── Work listing page skeleton ────────────────────────────────────────────────
export function WorkPageSkeleton() {
  return (
    <div className="min-h-screen bg-studio-black pt-16">

      {/* Header */}
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 py-16 md:py-20 border-b border-studio-border">
        <Sk className="h-3 w-32 mb-6" />
        <div className="flex items-end justify-between">
          <Sk className="h-14 w-72" />
          <Sk className="h-4 w-36" />
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 py-16 flex flex-col gap-4">
        <Sk className="w-full h-[440px]" />
        <Sk className="w-full h-[440px]" />
      </div>
    </div>
  )
}

// ── Generic inner page skeleton (About, Services, Privacy…) ──────────────────
export function GenericPageSkeleton() {
  return (
    <div className="min-h-screen bg-studio-black pt-16">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 py-16 md:py-24 border-b border-studio-border">
        <Sk className="h-3 w-20 mb-6" />
        <Sk className="h-14 w-80 mb-4" />
        <Sk className="h-5 w-full max-w-[480px] mt-6" />
        <Sk className="h-5 w-[85%] max-w-[400px] mt-3" />
      </div>
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 py-16 flex flex-col gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="py-8 border-t border-studio-border flex gap-8">
            <Sk className="h-6 w-12 shrink-0" />
            <div className="flex-1 flex flex-col gap-3">
              <Sk className="h-5 w-40" />
              <Sk className="h-4 w-full" />
              <Sk className="h-4 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
