import { TICKER_ITEMS } from '../lib/constants'

export default function Ticker() {
  // Duplicate items for seamless infinite scroll
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div
      className="border-t border-b border-studio-border py-[13px] overflow-hidden"
      aria-hidden
    >
      <div className="flex w-max animate-ticker">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-6 px-6 font-display text-[11px] font-bold text-studio-muted tracking-[0.12em] uppercase whitespace-nowrap"
          >
            {item}
            <span className="w-[4px] h-[4px] rounded-full bg-lime shrink-0" />
          </span>
        ))}
      </div>
    </div>
  )
}
