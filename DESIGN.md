# Design System — The Gur Story (by Gombard)

Built for **The Gur Story (গুড়ের গল্প)** (`thegurstory.com`), the inaugural seasonal food line under parent brand **Gombard**. Every token below is derived directly from [app/globals.css](app/globals.css) and [app/layout.tsx](app/layout.tsx).

## Color Palette

Strategy: **Full palette** grounded in sunlit Warm Cream paper, anchored by architectural Deep Forest bands and luminous Jaggery Gold / Golden Amber accents.

| Token | CSS Variable | Hex | Role |
|---|---|---|---|
| Warm Cream | `--warm-cream` | `#F6EFE2` | Primary page canvas |
| Soft White | `--soft-white` | `#FCF9F2` | Elevated surfaces, product cards, forms, drawers |
| Linen Tint | `--linen-tint` | `#EFE5D3` | Subtle fills, image frames, pill tags, hover states |
| Deep Forest | `--deep-forest` | `#173025` | Primary CTA buttons, architectural bands, footer, admin header, primary headings |
| Deep Forest Hover | `--deep-forest-hover` | `#214234` | Interactive dark hover state |
| Jaggery Gold | `--jaggery-gold` | `#A85E16` | Accent highlights, Bangla subtitles, active borders, focus outlines, rating stars |
| Golden Amber | `--golden-amber` | `#D4902F` | High-contrast highlight on Deep Forest surfaces (cart count badge, icons) |
| Amber Soft | `--amber-soft` | `#F3E2C3` | Text selection highlight, soft status pills |
| Charcoal | `--charcoal` | `#1E1C18` | Body copy |
| Charcoal Muted | `--charcoal-muted` | `#565047` | Secondary copy and metadata |
| Hairline Border | `--border-hairline` | `#DED3C0` | Card borders, table dividers, structural rules |
| Strong Hairline | `--border-strong` | `#C6B79E` | Hover borders, emphasized frames |
| Success | `--success` | `#1E6B47` | In-stock indicators, confirmed order banners, active coupons |
| Danger | `--danger` | `#9B2C2C` | Out-of-stock, low-stock warnings, destructive actions |

## Typography

Loaded via `next/font/google` in [app/layout.tsx](app/layout.tsx):

- **Display Serif (`--font-serif`):** `Libre Baskerville` (400, 400 italic, 700) — editorial headlines, wordmark, prices, and section titles (`text-wrap: balance`).
- **UI & Body Sans (`--font-sans`):** `Hanken Grotesk` (400, 500, 600, 700) — navigation, product specifications, checkout forms, and Admin tables.
- **Bengali Display (`--font-bengali`):** `Noto Serif Bengali` (400, 600, 700) — paired natively with `lang="bn"` for `গুড়ের গল্প` and Bangla headlines.
- **Bengali UI (`--font-bengali-sans`):** `Hind Siliguri` (400, 500, 600, 700) — Bangla navigation labels and UI copy.
- **Numerals:** `tabular-nums` (`font-variant-numeric: tabular-nums`) enforced on all BDT (`৳`) prices, pack weights, SKUs, order IDs, phone numbers, and Admin metrics.

## Layout, Rhythm & Surface Conventions

- **Corner Radius:** Crisp squared-organic `rounded-sm` (2–4px) across cards, buttons, and inputs; full circles reserved strictly for count badges, wishlist heart buttons, and the floating WhatsApp pill.
- **Hierarchy:** Headings lead directly without uppercase eyebrows/kickers above them. Structural separation comes from 1px `--border-hairline` rules and full-bleed Deep Forest vs. Warm Cream color fields rather than nested cards or heavy drop shadows.
- **Browser Surfaces:** Custom `::selection` (`--amber-soft` / `--deep-forest`), custom thin scrollbars, `--jaggery-gold` caret and `focus-visible` outlines, and `text-underline-offset: 4px`.
- **Motion:** Single calm reveal curve (`harvestRise`, `420ms cubic-bezier(0.16, 1, 0.3, 1)`), respecting `prefers-reduced-motion: reduce`.

## Photography & Asset Provenance

All shipping rasters live under `public/images/`:

| File | Subject | Provenance |
|---|---|---|
| `public/images/hero-gur.jpg` | Patali discs + Jhola syrup jar & brass spoon on cream linen | Generated editorial photography (replace with owner shoot at launch if desired) |
| `public/images/patali-gur.jpg` | Broken crystalline Patali Gur discs & terracotta dish | Generated editorial photography |
| `public/images/powder-gur.jpg` | Gur Powder in dark stoneware bowl with brass scoop & kraft pouch | Generated editorial photography |
| `public/images/jhola-gur.jpg` | Glass jar of golden Jhola Gur with dripping brass spoon | Derived portrait crop from `hero-gur.jpg` |
| `public/images/winter-harvest.jpg` | Sunlit palm frond shadows & winter morning light | Derived editorial landscape crop from `hero-gur.jpg` (swap with real grove harvest photo when owner supplies it) |
| `public/images/artisan-craft.jpg` | Macro detail of hand-molded Patali fracture texture | Derived editorial landscape crop from `patali-gur.jpg` (swap with real artisan hearth photo when owner supplies it) |
