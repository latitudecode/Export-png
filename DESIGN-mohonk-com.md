# Design System Inspired by Mohonk Mountain House

> Auto-extracted from `https://www.mohonk.com/` on 2026-04-23

## 1. Visual Theme & Atmosphere

Friendly, approachable design with rounded shapes and generous whitespace.

The hero section leads with "Discover the magic of Mohonk.".

**Key Characteristics:**
- EB Garamond as the heading font
- Inter as the body font for all running text
- Heading weight 400, letter-spacing -2.56px
- Light/white background (#e3ece4) as the primary canvas
- Primary accent `#0c5c40` used for CTAs and brand highlights
- 3 shadow level(s) detected — standard shadows
- Rounded corners (60px+) creating a friendly, approachable feel
- Tags: light, rounded, accented, serif

## 2. Color Palette & Roles

### Primary
- **Primary Accent** (`#0c5c40`) · `--color-primary`: Brand color, CTA backgrounds, link text, interactive highlights.
- **Secondary Accent** (`#3860be`) · `--color-secondary`: Secondary brand, hover states, complementary highlights.
- **Background** (`#e3ece4`) · `--color-bg`: Page background, primary canvas.
- **Background Secondary** (`#0c5c40`) · `--color-bg-secondary`: Cards, surfaces, alternating sections.

### Text
- **Text Primary** (`#212529`) · `--color-text`: Headings and body text.
- **Text Secondary** (`#7b9b8a`) · `--color-text-secondary`: Muted text, captions, placeholders.

### Borders & Surfaces
- **Border** (`#e5e5e5`) · `--color-border`: Dividers, outlines, input borders.

### Full Extracted Palette

| # | Hex | CSS Variable | Role | Area | Contrast |
|---|---|---|---|---|---|
| 1 | `#ffffff` | `--palette-1` | button | large | text-dark |
| 2 | `#0c5c40` | `--palette-2` | text-accent | large | text-light |
| 3 | `#e3ece4` | `--palette-3` | block | large | text-dark |
| 4 | `#7b9b8a` | `--palette-4` | text-accent | small | text-dark |
| 5 | `#3860be` | `--palette-5` | text-accent | small | text-light |
| 6 | `#52311c` | `--palette-6` | text-accent | small | text-light |

## 3. Typography Rules

- **Heading Font:** `EB Garamond`, sans-serif
- **Body Font:** `Inter`, sans-serif

### Type Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| H1 | EB Garamond | 64px | 400 | 70.4px | -2.56px |
| H2 | EB Garamond | 64px | 400 | 70.4px | -2.56px |
| H3 | EB Garamond | 32px | 400 | 35.2px | -1.28px |
| H4 | EB Garamond | 32px | 400 | 35.2px | -1.28px |
| Body | Inter | 12px | 500 | 18px | 1.44px |
| Small | Inter | 12px | 500 | 18px | 1.44px |

### Type Scale

| Token | Size | Suggested Usage |
|---|---|---|
| Display | `64px` | headings |
| H1 | `48px` | headings |
| H2 | `36px` | headings |
| H3 | `32px` | headings |
| H4 | `30px` | headings |
| Body L | `24px` | body / supporting text |
| Body | `16px` | body / supporting text |
| Small | `15px` | body / supporting text |
| XS | `14.4px` | body / supporting text |
| Caption | `14px` | body / supporting text |

## 4. Component Stylings

### Primary Button

```css
.btn-primary {
  background: transparent;
  color: #000000;
  border-radius: 0px;
  padding: 1px 6px;
  font-size: 14px;
  font-weight: 400;
  border: none;
  cursor: pointer;
}
```

### Ghost Button

```css
.btn-ghost {
  background: transparent;
  color: #ffffff;
  border-radius: 0px;
  padding: 0px 0px;
  font-size: 14px;
  font-weight: 500;
  border: none;
  cursor: pointer;
}
```

### Outline Button

```css
.btn-outline {
  background: transparent;
  color: #ffffff;
  border-radius: 60px;
  padding: 10.8px 16.8px;
  font-size: 12px;
  font-weight: 500;
  border: 1px solid rgba(0, 0, 0, 0);
  cursor: pointer;
}
```

### Filled Button

```css
.btn-filled {
  background: #ffffff;
  color: #0c5c40;
  border-radius: 60px;
  padding: 10.8px 16.8px;
  font-size: 12px;
  font-weight: 500;
  border: 1px solid rgb(255, 255, 255);
  cursor: pointer;
}
```

### Filled Button 2

```css
.btn-filled-2 {
  background: #0c5c40;
  color: #212529;
  border-radius: 0px;
  padding: 120px 24px;
  font-size: 14px;
  font-weight: 500;
  border: none;
  cursor: pointer;
}
```

### Ghost Button 2

```css
.btn-ghost-2 {
  background: transparent;
  color: #e3ece4;
  border-radius: 0px;
  padding: 0px 0px;
  font-size: 64px;
  font-weight: 400;
  border: none;
  cursor: pointer;
}
```

## 5. Layout Principles

- **Base spacing unit:** `10.8px` — use multiples (21.6px, 32.400000000000006px, 43.2px, etc.)

### Spacing Scale (extracted from real elements)

| Token | Value | Role |
|---|---|---|
| spacing-1 | `10.8px` | element |
| spacing-2 | `9.75px` | element |
| spacing-3 | `8px` | element |
| spacing-4 | `12px` | element |
| spacing-5 | `24px` | card |
| spacing-6 | `60px` | section |
| spacing-7 | `100px` | section |
| spacing-8 | `15px` | element |

### Border Radius Scale

| Token | Value | Element |
|---|---|---|
| radius-card | `60px` | card |
| radius-button | `12px` | button |
| radius-card | `50px` | card |
| radius-subtle | `2px` | subtle |
| radius-subtle | `1px` | subtle |
| radius-card | `20px` | card |

## 6. Depth & Elevation

| Level | Shadow | Usage |
|---|---|---|
| Mid | `rgb(153, 153, 153) 0px 2px 10px -3px` | Dropdowns, popovers |
| Low | `rgb(199, 197, 199) -3px -3px 5px -2px` | Cards, subtle elevation |
| Mid | `rgb(199, 197, 199) 0px 0px 12px 2px` | Dropdowns, popovers |


## 7. Do's and Don'ts

### Do
- Use `#e3ece4` as the primary background color
- Use `EB Garamond` for all headings and `Inter` for body text
- Use `#0c5c40` as the single dominant accent/CTA color
- Maintain `10.8px` as the base spacing unit — all gaps should be multiples
- Use rounded corners (`60px`+) consistently for all interactive elements
- Use serif fonts for headlines to maintain editorial authority
- Apply the shadow system for elevation — use the extracted shadow values
- Use weight 400 for headings to match the brand's typographic voice

### Don't
- Don't use colors outside the extracted palette without justification
- Don't substitute EB Garamond/Inter with generic alternatives
- Don't use irregular spacing — stick to 10.8px grid
- Don't use dark/black backgrounds — this is a light-themed design
- Don't use sharp corners — they feel hostile in this rounded design language
- Don't mix in geometric sans-serif headlines — it breaks the editorial tone
- Don't use pure black (#000000) for text — use `#212529` instead
- Don't add decorative elements not present in the original design — no badges, ribbons, banners, or ornaments unless the source site uses them
- Don't invent UI patterns the source site doesn't have — if the original has no NEW badge, don't add one just because a red is in the palette

## 8. Responsive Behavior

| Breakpoint | Width | Notes |
|---|---|---|
| Mobile | < 640px | Single column, stack sections, reduce font sizes ~80% |
| Tablet | 640–1024px | 2-column where appropriate, maintain spacing ratios |
| Desktop | 1024–1440px | Full layout as designed |
| Wide | > 1440px | Max-width container, center content |

- Touch targets: minimum 44×44px on mobile
- Maintain 10.8px base unit across breakpoints — only scale multipliers

## 9. Agent Prompt Guide

### Quick Color Reference

```
Background:  #e3ece4
Text:        #212529
Accent:      #0c5c40
Secondary:   #3860be
Border:      #e5e5e5
```

### Example Prompts

1. "Build a hero section with a `#e3ece4` background, `EB Garamond` heading in `#212529`, and a `#0c5c40` CTA button with 60px radius."
2. "Create a pricing card using background `#0c5c40`, border `#e5e5e5`, `Inter` for text, and 32.400000000000006px padding."
3. "Design a navigation bar — `#e3ece4` background, `#212529` links, `#0c5c40` for active state."
4. "Build a feature grid with 3 columns, 32.400000000000006px gap, each card using the card component style."
5. "Create a footer with `#212529` background, `#e3ece4` text, and 21.6px padding."

### Iteration Guide

1. Start with layout structure (sections, grid, spacing)
2. Apply colors from the palette — background first, then text, then accents
3. Set typography — font families, sizes from the type scale, weights
4. Add components — buttons, cards, inputs using the specs above
5. Apply border-radius consistently across all elements
6. Add shadows for depth — use the extracted shadow values, not defaults
7. Check responsive behavior — test mobile and tablet layouts
8. Final pass — verify all colors match, spacing is consistent, fonts are correct

## 10. CSS Custom Properties

> 186 custom properties extracted from `:root` / `html` stylesheets.

### Color Variables

| Variable | Value |
|---|---|
| `--fc-page-bg-color` | `#fff` |
| `--fc-neutral-bg-color` | `hsla(0,0%,82%,.3)` |
| `--fc-border-color` | `#ddd` |
| `--fc-button-text-color` | `#fff` |
| `--fc-button-bg-color` | `#2c3e50` |
| `--fc-button-border-color` | `#2c3e50` |
| `--fc-button-hover-bg-color` | `#1e2b37` |
| `--fc-button-hover-border-color` | `#1a252f` |
| `--fc-button-active-bg-color` | `#1a252f` |
| `--fc-button-active-border-color` | `#151e27` |
| `--fc-event-bg-color` | `#3788d8` |
| `--fc-event-border-color` | `#3788d8` |
| `--fc-event-text-color` | `#fff` |
| `--fc-event-selected-overlay-color` | `rgba(0,0,0,.25)` |
| `--fc-more-link-bg-color` | `#d0d0d0` |
| `--fc-non-business-color` | `hsla(0,0%,84%,.3)` |
| `--fc-bg-event-color` | `#8fdf82` |
| `--fc-highlight-color` | `rgba(188,232,241,.3)` |
| `--fc-today-bg-color` | `rgba(255,220,40,.15)` |
| `--wp-block-synced-color` | `#7a00df` |
| `--wp-editor-canvas-background` | `#ddd` |
| `--wp-admin-theme-color` | `#007cba` |
| `--wp-admin-theme-color-darker-10` | `#006ba1` |
| `--wp-admin-theme-color-darker-20` | `#005a87` |
| `--wp--preset--color--black` | `#141414` |
| `--wp--preset--color--cyan-bluish-gray` | `#abb8c3` |
| `--wp--preset--color--white` | `#fff` |
| `--wp--preset--color--pale-pink` | `#f78da7` |
| `--wp--preset--color--vivid-red` | `#cf2e2e` |
| `--wp--preset--color--luminous-vivid-orange` | `#ff6900` |
| ... | *(64 more)* |

### Spacing Variables

| Variable | Value |
|---|---|
| `--fc-event-resizer-thickness` | `8px` |
| `--fc-event-resizer-dot-total-width` | `8px` |
| `--fc-event-resizer-dot-border-width` | `1px` |
| `--fc-bg-event-opacity` | `0.3` |
| `--fc-daygrid-event-dot-width` | `8px` |
| `--wp-admin-border-width-focus` | `2px` |
| `--wp--preset--aspect-ratio--square` | `1` |
| `--wp--preset--spacing--30` | `.67rem` |
| `--wp--preset--spacing--70` | `3.38rem` |
| `--wp--preset--spacing--0` | `0` |
| `--wp--style--global--content-size` | `1280px` |
| `--wp--style--global--wide-size` | `1320px` |
| `--wp--style--block-gap` | `24px` |
| `--swiper-navigation-size` | `44px` |

### Typography Variables

| Variable | Value |
|---|---|
| `--fc-small-font-size` | `.85em` |
| `--fc-neutral-text-color` | `grey` |
| `--fc-more-link-text-color` | `inherit` |
| `--wp--preset--font-size--normal` | `16px` |
| `--wp--preset--font-size--huge` | `42px` |
| `--wp--preset--font-size--small` | `clamp(24px, 1.5rem + ((1vw - 6.4px) * -0.588), 20px)` |
| `--wp--preset--font-size--medium` | `clamp(24px, 1.5rem + ((1vw - 6.4px) * 1.176), 32px)` |
| `--wp--preset--font-size--large` | `clamp(24px, 1.5rem + ((1vw - 6.4px) * 1.765), 36px)` |
| `--wp--preset--font-size--x-large` | `clamp(32px, 2rem + ((1vw - 6.4px) * 2.353), 48px)` |
| `--wp--preset--font-size--caption` | `12px` |
| `--wp--preset--font-size--body` | `14px` |
| `--wp--preset--font-size--xx-large` | `clamp(36px, 2.25rem + ((1vw - 6.4px) * 4.118), 64px)` |
| `--wp--preset--font-family--inter` | `Inter,sans-serif` |
| `--wp--custom--font-weight--black` | `900` |
| `--wp--custom--font-weight--bold` | `700` |
| `--wp--custom--font-weight--extra-bold` | `800` |
| `--wp--custom--font-weight--extra-light` | `200` |
| `--wp--custom--font-weight--light` | `300` |
| `--wp--custom--font-weight--medium` | `500` |
| `--wp--custom--font-weight--regular` | `400` |
| ... | *(13 more)* |

### Other Variables

| Variable | Value |
|---|---|
| `--fc-now-indicator-color` | `red` |
| `--wp-block-synced-color--rgb` | `122,0,223` |
| `--wp-bound-block-color` | `var(--wp-block-synced-color)` |
| `--wp-admin-theme-color--rgb` | `0,124,186` |
| `--wp-admin-theme-color-darker-10--rgb` | `0,107,160.5` |
| `--wp-admin-theme-color-darker-20--rgb` | `0,90,135` |
| `--wp--preset--aspect-ratio--4-3` | `4/3` |
| `--wp--preset--aspect-ratio--3-4` | `3/4` |
| `--wp--preset--aspect-ratio--3-2` | `3/2` |
| `--wp--preset--aspect-ratio--2-3` | `2/3` |
| `--wp--preset--aspect-ratio--16-9` | `16/9` |
| `--wp--preset--aspect-ratio--9-16` | `9/16` |
| `--wp--preset--aspect-ratio--628-420` | `628/420` |
| `--wp--preset--aspect-ratio--283-400` | `283/400` |
| `--wp--preset--aspect-ratio--283-460` | `283/460` |
| ... | *(30 more)* |
