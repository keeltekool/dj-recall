# DJ Recall — Design Package

Sibling hub of the DJ portfolio site. **Light-first**, purple + magenta accents. Bebas Neue display, system body.

## Files

- `index.html` — package overview / entry
- `design-system.html` — tokens, color, type, anatomy, rules
- `mockup.html` — full 5-section page mockup
- `components.html` — component library with all variants
- `responsive.html` — mobile + desktop × dark + light

## Shared

- `shared/tokens.css` — all CSS custom properties
- `shared/components.css` — component classes
- `shared/common.js` — theme toggle + scroll fade-in

## For the build (Next.js 16 + Tailwind v4)

The tokens map directly to Tailwind v4 `@theme`:

```css
@import "tailwindcss";

@theme {
  --color-bg: #fafafa;
  --color-fg: #171717;
  --color-accent: #7c3aed;       /* purple, primary */
  --color-accent-2: #e91e8c;     /* magenta, secondary */
  --color-learn: #12b5cf;
  /* ... full list in shared/tokens.css ... */

  --font-display: "Bebas Neue", sans-serif;
  --font-body: system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
```

## Tokens at a glance

### Color — Light (default)
| Role      | Value     |
|-----------|-----------|
| bg        | `#fafafa` |
| bg-elev   | `#ffffff` |
| bg-subtle | `#f3f0f8` |
| fg        | `#171717` |
| fg-muted  | `#6b6b6b` |
| border    | `#e8e4ef` |
| accent (purple)  | `#7c3aed` |
| accent-2 (magenta) | `#e91e8c` |
| learn (cyan)     | `#12b5cf` |

### Color — Dark (optional parity)
| Role      | Value     |
|-----------|-----------|
| bg        | `#0f0b14` |
| bg-elev   | `#1a1420` |
| fg        | `#ededed` |
| fg-muted  | `#a09aa8` |
| border    | `#2e2538` |
| accent    | `#a78bfa` |
| accent-2  | `#ff2d9b` |
| learn     | `#22d3ee` |

### Typography
- **Display**: Bebas Neue 400, uppercase, tracking 0.06–0.16em
- **Body**: system stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, ...`)
- **Mono**: JetBrains Mono 400/500 — eyebrows, pills, metadata

### Key classes
- `.card` — technique card; tonal hover + `translateY(-4px)`
- `.pill.pill-basic | pill-intermediate | pill-advanced` — difficulty
- `.btn.btn-primary | btn-ghost | btn-learn` — 3 button variants
- `.section-title` — underline-offset 8, accent decoration
- `.iframe-frame` — 600h rounded-lg container for embeds
- `.fade-in` — scroll-triggered fade; shared IntersectionObserver

## Distinction from portfolio
Two deliberate shifts: (1) **light-first** — easier on the eyes for long practice sessions, (2) **purple** (`#7C3AED`) leading the accents, with magenta kept as a secondary highlight so both sites still read as siblings. Cyan `--learn` reserved for learning-state chrome (progress, basic-difficulty pill).
