<!-- Design system adapted from design-library/figma. Source: https://github.com/VoltAgent/awesome-design-md (MIT). No brand assets copied. -->

# Design system — LINGUA/OS (Figma Editorial + Playful Blocks)

## Direction
A confident black-and-white editorial frame energized by hand-cut pastel color blocks. The learning workspace stays crisp and readable — pure white canvas, pure black ink, pill-shaped CTAs, and monospace metadata eyebrows — while hero banners, interactive lesson steps, XP streaks, and study modes drop into saturated lime, lilac, mint, cream, coral, or deep navy panels. Feels like a joyful, tactile studio for serious language learning. Supports two cohesive themes: **Figma Light** (default) and **Figma Dark** (near-black canvas `#0c0c0f` with crisp surfaces `#16161b` and the same pastel accents).

## Color roles
### Light (default)
- Canvas: `#ffffff`
- Surface soft: `#f7f7f5`
- Ink: `#000000`
- Muted ink: `#52525b`
- Primary / CTA: `#000000` (on-primary: `#ffffff`)
- Hairline border: `#e6e6e6` (strong border: `#000000` on active/interactive cards)
- Pastel blocks:
  - Lime: `#dceeb1` (Continue learning / active streaks)
  - Lilac: `#c5b0f4` (Interactive game exercises / Quizlet modes)
  - Mint: `#c8e6cd` (Correct answers / Vocabulary review)
  - Cream: `#f4ecd6` (Theory / Stories / Warm reading)
  - Coral: `#f3c9b6` (Listening / Speaking / Dialogue)
  - Deep Navy: `#1f1d3d` (Inverse highlight cards / Finish celebration, ink `#ffffff`)
- Accent Magenta: `#ff3d8b` (Combo badges, streak fire, special highlights)
- Semantic Success: `#1ea64a`
- Semantic Danger: `#e11d48`

### Dark (`html[data-theme="dark"]`)
- Canvas: `#0b0b0e`
- Surface solid: `#15151a`
- Surface soft: `#1e1e26`
- Ink: `#ffffff`
- Muted ink: `#a1a1aa`
- Primary / CTA: `#ffffff` (on-primary: `#000000`)
- Hairline border: `rgba(255, 255, 255, 0.12)`
- Pastel accents retain high-contrast dark-friendly tints (`#dceeb1`, `#c5b0f4`, `#c8e6cd`, `#f3c9b6`, `#ff3d8b`) with dark ink `#0b0b0e` on filled pastel blocks and soft tinted borders on dark cards.

## Type
- Display / Body: `'Rubik', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- Eyebrow / Badges / Counters: `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace`
- Scale:
  - Display hero: `clamp(32px, 4.5vw, 56px)`, weight `600`, line-height `1.05`, tracking `-0.03em`
  - Section headline: `clamp(22px, 2.6vw, 30px)`, weight `600`, line-height `1.2`, tracking `-0.02em`
  - Card title: `18–20px`, weight `700`, line-height `1.3`
  - Body: `16px`, weight `400`, line-height `1.5`
  - Eyebrow / caption: `11–12px` mono, uppercase, tracking `0.08em`

## Layout
- App shell: 252px clean sidebar (68px collapsed rail) + max-width `1120px` main canvas; focused `780px` centered column during interactive lesson game sessions.
- Radius: `50px` (pill buttons, badges, progress bars), `24px` (pastel hero/game panels), `16px` (cards), `10px` (word-bank chips, inputs).
- Borders & shadows: Crisp `1px`–`1.5px` borders, subtle tactile bottom edge (`box-shadow: 0 3px 0 #000` on interactive game chips/buttons in light mode) instead of blurry generic SaaS glow shadows.

## Components
- **Primary Pill Button**: `#000000` bg, `#ffffff` text, `border-radius: 50px`, crisp lift on hover, pressed state.
- **Pastel Color Block Card**: Solid pastel background (`lime` / `lilac` / `mint` / `cream` / `coral`), `border-radius: 24px`, `1.5px solid rgba(0,0,0,0.08)`, pure `#000000` text for maximum legibility.
- **Game Exercise Stage**: Top segmented progress bar + combo flame + XP badge + sound toggle; centered interactive card (word-bank chips, matching grid, fill-in-the-blank, audio dictation); tactile Check / Continue footer banner (mint on success, coral-red on retry).
- **Word Bank Chip / Match Tile**: Crisp tactile pill/tile with subtle 2px bottom border, pop animation on tap, disabled ghost slot when placed.

## Do / Don't
- **Do** use pure white/black framing so the pastel blocks pop with editorial confidence.
- **Do** keep pure `#000000` ink on pastel fills (never pale gray text on pastels).
- **Do** make interactive exercise elements feel physical (tactile chips, crisp feedback banners, micro-animations).
- **Don't** use generic purple-blue AI gradients, blurry neon glows, or cluttered 4-theme selectors.
- **Don't** sacrifice legibility or mobile tap targets (`>= 44px`).
