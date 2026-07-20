# SYSTEM DESIGN & STYLE GUIDE
## Claudia de Vilafamés — Web Architecture & Visual Guidelines

This document outlines the official design tokens, typography rules, component standards, dark mode implementation, and layout conventions for the **Claudia de Vilafamés** web project. All future code modifications and new page additions MUST strictly adhere to this style guide.

---

## 1. Color Palette & CSS Tokens

The visual language uses curated HSL / HEX color tokens with a high-contrast dark theme counterpart.

### Light Mode (Default)
- **Primary Brand Green**: `#109438` (`--brand-green`) — Extracted directly from Claudia's official studio logo.
- **Primary Text**: `#222222` (`--text-dark`) — Deep charcoal for high legibility.
- **Muted Text**: `#666666` (`--text-muted`) — Secondary descriptions and subtitles.
- **Light Text / Accent**: `#ffffff` (`--text-light`) — High contrast text on dark cards/buttons.
- **Page Background**: `#fafafa` (`--bg-light`) — Soft off-white to reduce glare.
- **Card & Surface BG**: `#ffffff` (`--card-bg`) — Crisp white for cards, panels, and modals.
- **Header & Navbar BG**: `#ffffff` (`--nav-bg`) — Sticky header surface background.
- **Borders & Dividers**: `#e0e0e0` (`--border-color`) — Subtle neutral borders.

### Dark Mode (`body.dark-theme`)
- **Primary Text**: `#e8e8e8` (`--text-dark`)
- **Muted Text**: `#aaaaaa` (`--text-muted`)
- **Page Background**: `#121212` (`--bg-light`)
- **Card & Surface BG**: `#1e1e1e` (`--card-bg`)
- **Header & Navbar BG**: `#181818` (`--nav-bg`)
- **Borders & Dividers**: `#333333` (`--border-color`)

---

## 2. Typography Hierarchy

Two Google Fonts set the tone of the site:
1. **Primary Font**: `'Montserrat', sans-serif` (`--font-primary`) — Modern, clean, and elegant.
2. **Secondary Font**: `'Playfair Display', serif` (`--font-secondary`) — Refined editorial serif for titles and artistic quotes.

### Heading Standards
- **Site Title / Brand Header**: `Montserrat`, weight 300, uppercase, `letter-spacing: 8px`.
- **Hero Title**: `Montserrat`, weight 600, uppercase, `letter-spacing: 2px`.
- **Section Titles (`h2`, `h3`)**: `Playfair Display`, weight 400, `letter-spacing: 0.5px`.
- **Subtitles & Badges**: `Montserrat`, weight 600, uppercase, `letter-spacing: 1.5px` to `3px`.

---

## 3. UI Component Standards

### Buttons
All buttons across the site (`.btn-primary`, `.lang-btn`, `.theme-btn`, `.collection-nav-btn`) share unified physical traits:
- **Border Radius**: `4px` (or `3px` for compact header buttons).
- **Background**: `var(--card-bg)`.
- **Border**: `1px solid var(--border-color)`.
- **Typography**: `Montserrat`, weight 600, uppercase, `letter-spacing: 1.5px`.
- **Elevation / Shadow**: `0 2px 6px rgba(0, 0, 0, 0.06)` (`var(--shadow-sm)`).
- **Hover State**:
  - `background-color: var(--brand-green);`
  - `border-color: var(--brand-green);`
  - `color: #ffffff;`
  - `transform: translateY(-2px);`
  - `box-shadow: 0 6px 18px rgba(16, 148, 56, 0.25);`

### Collection Navigation Bar
Located at the bottom of the collection gallery:
- **Alignment**: Centered horizontally (`display: flex; justify-content: center; align-items: center; gap: 16px;`).
- **Icons**: Clean inline SVG icons (left/right arrows and overview grid icon).
- **Page Indicator**: Formatted with double digits (e.g., `01 / 05`).

### Header Controls
- **Top Left**: Dark Mode Switcher (`.theme-switcher` with sun/moon SVG icon).
- **Top Right**: Language Switcher (`.lang-switcher` with SVG flag icons for VAL, ESP, ENG).

---

## 4. Layout & Gallery Rules

1. **Sticky Footer Flexbox**:
   - `html { height: 100%; }`
   - `body { min-height: 100vh; display: flex; flex-direction: column; }`
   - `main { flex: 1 0 auto; }`
   - `.social-section, footer { flex-shrink: 0; }`

2. **Collections Overview Grid**:
   - 3-column responsive grid (`grid-template-columns: repeat(3, 1fr)` on desktop, 2 on tablet, 1 on mobile).
   - Card cover height: `260px` with dark gradient overlay and white title inside the cover image.

3. **Collection Gallery Grid (Masonry / Pure Paintings)**:
   - Multi-column masonry flow (`column-count: 3; column-gap: 24px;`).
   - Paintings MUST NEVER be cropped (`height: auto; width: 100%; object-fit: contain`).
   - Display full natural canvas proportions for panoramic, portrait, and square paintings.

---

## 5. Social Media Divider Bar

- Positioned directly on the line separating `<main>` and `<footer>`.
- Circular buttons (`width: 42px; height: 42px; border-radius: 50%`).
- White background, subtle border, turning brand green on hover with white SVG icon.

---

*Last Updated: 2026*
