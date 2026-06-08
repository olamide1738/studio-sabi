# Studio Sabi — React App

Web presence for Studio Sabi, a Lagos-based design and development studio.

## Stack

| Tool | Purpose |
|---|---|
| Vite | Build tool & dev server |
| React 19 + TypeScript | UI framework |
| Tailwind CSS v3 | Utility-first styling |
| Google Fonts | Syne (display) + Outfit (body) |

## Getting Started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Project Structure

```
src/
├── components/
│   ├── Nav.tsx            # Sticky navigation bar
│   ├── Hero.tsx           # Hero section with headline + stats
│   ├── Ticker.tsx         # Scrolling marquee strip
│   ├── Services.tsx       # Services grid (featured + 2 cards)
│   ├── BrandPalette.tsx   # Colour swatches
│   ├── BrandTypography.tsx # Type specimens
│   ├── LogoUsage.tsx      # Logo on dark / light / lime
│   └── Footer.tsx         # Footer
├── lib/
│   └── constants.ts       # Brand tokens, nav links, data arrays
├── App.tsx                # Root — assembles all sections
├── main.tsx               # Entry point
└── index.css              # Tailwind directives + global styles
```

## Brand Tokens

All brand data lives in `src/lib/constants.ts`. Edit there to update:
- Company name, tagline, contact details
- Hero stats
- Ticker items
- Services list
- Colour palette
- Logo variants

## Brand Colours

| Name | Hex |
|---|---|
| Sabi Lime | `#CAFF47` |
| Deep Black | `#090909` |
| Studio Dark | `#111111` |
| Warm White | `#EEECE6` |
| Lagos Mist | `#65655F` |

## Fonts

- **Syne ExtraBold 800** — headlines, logo, display labels  
- **Outfit 400/500/600** — body copy, UI text
