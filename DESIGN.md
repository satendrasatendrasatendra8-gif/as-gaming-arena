# AS Gaming Arena 🎮 — Design System

**Aggressive dark gaming UI for Free Fire esports tournaments.** Deep black background (0.115 0 0), vivid crimson accents (0.55 0.22 25), sharp edges, high contrast. Mobile-first card layout with elevated shadows. Monospace precision for wallet/transactions. Tab navigation with crimson active indicator.

## Color Palette

| Role | OKLCH | Usage |
|------|-------|-------|
| background | 0.115 0 0 | Deep immersive charcoal |
| foreground | 0.95 0 0 | High-contrast white text |
| card | 0.16 0 0 | Tournament/wallet cards |
| accent | 0.55 0.22 25 | Crimson CTAs, amounts, active states |
| destructive | 0.45 0.18 22 | Dark red warnings, rejections |
| muted | 0.2 0 0 | Secondary backgrounds |
| border | 0.25 0 0 | Card dividers |

## Typography

| Layer | Font | Size | Weight | Usage |
|-------|------|------|--------|-------|
| display | Space Grotesk | 32/28/24px | 700 | Titles, headers |
| body | DM Sans | 16/14px | 400/500 | Details, forms |
| mono | Geist Mono | 12/13px | 400 | Coins, amounts, timestamps |

## Structural Zones

| Zone | Background | Border | Treatment |
|------|-----------|--------|-----------|
| header | card | border-top | User name, coin balance, logout |
| nav-tabs | background | transparent | Active: crimson underline |
| cards | card | border | Elevated shadow, hover glow |
| buttons | accent | accent | Rounded-none (sharp), font-semibold |
| inputs | muted | input focus-ring-accent | Full width mobile |
| footer | background | — | Minimal spacing |

## Component Patterns
- **CTAs**: bg-accent, rounded-none, font-semibold, hover:shadow-accent-glow
- **Cards**: elevated-card utility (shadow-elevated, border, rounded-lg)
- **Tabs**: muted-foreground inactive, accent crimson active underline
- **Badges**: monospace 12px, success/warning/destructive semantic colors
- **Inputs**: bg-muted, border-input, focus ring-accent

## Motion
- all elements: transition-smooth (0.3s cubic-bezier)
- cards: hover shadow-accent-glow
- buttons: active scale-95 on click
- loading: pulse 2s on disabled CTAs

## Constraints
- Radius: 0.5rem cards, 0 buttons (sharp gaming feel)
- Spacing: 16px base, 8px micro
- No gradients, solid color depth via layering
- Crimson max 15% of UI
- Dark mode only

## Signature Detail
Crimson pulse glow on active tournament cards. Monospace precision for all transaction amounts — reinforces security and technical authority.

## Assets
Fonts: Space Grotesk, DM Sans, Geist Mono in `/public/assets/fonts/`. Preview: `.platform/design/preview-1776301432698.jpg`
