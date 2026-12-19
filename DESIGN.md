# Design

## Direction

"Legal Dossier" — a restrained, editorial legal identity. Navy structure, ivory paper, and a single antique-brass accent. Content is organised with typography, hairline rules, and generous spacing rather than rows of identical cards. Icons and decoration serve recognition and wayfinding; they are never filler.

## Palette

Tokens live in `app/globals.css`.

- **Navy (Primary)**: `#1b2638` (`--navy`) and `#111a29` (`--navy-dark`) for structure, headers, and dark sections.
- **Gold (Accent, light surfaces)**: `#8a631d` (`--gold` / `--gold-ink`) — meets AA on ivory and card surfaces.
- **Gold on dark surfaces**: `#c9973a` (`--gold-on-dark`) — used for text and icons placed on navy (5.77:1 on navy, 6.62:1 on navy-dark). Never use `--gold` text on navy.
- **Gold hover**: `#6f4f16` (`--gold-soft`) — darker hover state for gold buttons with light text.
- **Ivory (Background)**: `#f4f1ea` (`--ivory`), with `#faf8f2` (`--card`) for raised surfaces.
- **Charcoal (Ink)**: `#252b33` (`--charcoal`) for body text; `#4a5060` (`--muted-foreground`) for secondary text.
- Semantic accents: `--blue #2c5282`, `--jade #2f7a5e`, `--destructive #8c2f2f`.

Dark surfaces automatically remap `.text-gold` descendants to `--gold-on-dark` so contrast is preserved.

## Typography

- **Heading**: `var(--font-heading)` = `var(--font-serif)` — Sarabun (Google Fonts via `next/font`, weights 400–800, Thai + Latin subsets).
- **Body**: `var(--font-sans)` — Tahoma, Leelawadee UI, Arial, sans-serif.
- **Mono**: `var(--font-mono)` — Consolas / Courier New, reserved for numbers and data only.
- Body copy measure: ~65–75 characters (`max-w-[68ch]` / `.prose-legal`).

## Shape & elevation

- Radius scale (Tailwind tokens in `globals.css`): `sm 6px · md 8px · lg 10px · xl 12px · 2xl 16px · 3xl 20px`. Cards use `rounded-xl` (12px); media/feature panels use `rounded-2xl` (16px) at most. Pills (`rounded-full`) only for true chips, avatars, and status badges. No `rounded-[2rem]` or larger.
- Elevation uses three warm-neutral tokens only: `shadow-card`, `shadow-card-hover`, `shadow-panel`. No colored halo shadows or blurred decorative glows.
- Hover feedback is limited to border, shadow, underline, or arrow nudges. Clickable cards do not jump/lift; non-clickable cards have no hover motion.

## Components

- **Header**: 3-layer structure (Top Info, Branding, Navigation). One language switcher per viewport: compact in the top bar at `lg+`, comfortable (44px tall) in the branding bar below `lg`. Mobile menu locks scroll and closes on `Escape`, returning focus to the toggle.
- **Mega Menu**: 4-column layout; links are plain lists, no side rail or repeated icon tiles. Elevation uses `shadow-panel`.
- **Cards**: `rounded-xl`, `border-border`, `bg-card`, `shadow-card`. Small icon (20px in a 40–44px tile) only when it aids recognition, maximum one icon per card. No nested cards, no gradient accent lines, no glass/blur.
- **Section rhythm**: no eyebrow/kicker labels above headings. Headings carry their own weight. Numbered sequences (01–05) are used only where order carries meaning (e.g., work process).
- **Buttons**: Gold gradient or solid Navy/Gold depending on context. Gold buttons use light text, `rounded-lg`, and hover with `--gold-soft`.
- **Icon system**: Lucide only, with `components/ui/icon.tsx` as the default wrapper (decorative icons are `aria-hidden`, stroke weight scales with optical size). Channel/brand marks (LINE, Facebook, WhatsApp, X, Google) live in `components/icons/brand-icons.tsx`. Case-type mapping lives in `lib/data/case-categories.ts`; service icons in `lib/service-icons.ts` (typed, with fallback).

## Layout

- **Container**: `components/container.tsx` with consistent max-width and padding.
- **Grid**: editorial rows/list-columns with hairline rules are preferred over uniform card grids. Cards are reserved for independently actionable or comparable items.
- **Spacing**: generous rhythm (`py-16`–`py-20` on marketing sections); tighter spacing for dense reference content.
- **Focus & browser surfaces**: global `:focus-visible` outline (navy on light, gold-on-dark on dark), themed `::selection`, `caret-color`, and thin scrollbars.

## Content & legal accuracy

- Service detail pages show a "ฐานกฎหมายที่เกี่ยวข้อง / Statutory References" block sourced from `lib/data/legal-basis.ts`.
- Article pages render category-level statutory references from the same file.
- References are orientation only and carry a disclaimer that statutes may be amended and each matter requires case-specific review.

## Brand assets

- Site favicon and PWA icons use the firm's circular navy-and-gold seal (`public/favicon.ico`, `icon-16/32/48/192/512`, `icon-maskable-512x512.png`, `apple-icon.png`, `law-office-logo.png`).
- Structured-data `logo` points to `https://www.thiangthamlaw.com/law-office-logo.png`.
