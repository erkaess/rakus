---
name: "Rakus"
description: "Warm, grounded financial utility design system for Rakus, an Indonesian UMKM HPP and pricing calculator."
---

## Overview

Rakus is a practical, approachable cost-of-goods (HPP) and pricing calculator built for Indonesian UMKM owners across culinary (F&B), retail, and custom production. The interface balances spreadsheet-grade numerical clarity with warm, unintimidating surfaces—avoiding cold corporate accounting aesthetics in favor of warm cream paper tones, deep forest green anchors, and burnt amber highlights for key margin insights.

The design style pairs **Minimalism** with **Tonal Layering**: generous breathing room, clear typographic hierarchy, tabular numerals for IDR currency and gram/unit math, and subtle `1px` warm borders without heavy drop shadows.

## Colors

The palette anchors on a deep **Forest Green** (`#003629` / `#1B4D3E`) for primary actions and trustworthy financial grounding, paired with **Warm Cream** (`#FBF9F6`) paper surfaces and **Burnt Amber** (`#904D00` / `#FE932C`) for highlights, alerts, and pricing calls to action. Status colors (`success`, `warning`) are mode-agnostic and reserved strictly for margin health indicators.

```yaml
colors:
  success: "#166534"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#003629"
    on-primary: "#FFFFFF"
    primary-container: "#1B4D3E"
    on-primary-container: "#BAEED9"
    secondary: "#904D00"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFEDE3"
    on-secondary-container: "#663500"
    tertiary: "#4C221C"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#673831"
    on-tertiary-container: "#FFDAD5"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF9F6"
    on-background: "#1B1C1A"
    surface: "#FBF9F6"
    surface-dim: "#DBDAD7"
    surface-bright: "#FBF9F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F3F0"
    surface-container: "#EFEEEB"
    surface-container-high: "#EAE8E5"
    surface-container-highest: "#E4E2DF"
    on-surface: "#1B1C1A"
    surface-variant: "#DCE5DF"
    on-surface-variant: "#404945"
    outline: "#707974"
    outline-variant: "#C0C9C3"
    inverse-surface: "#30312F"
    inverse-on-surface: "#F2F0ED"
    inverse-primary: "#9ED1BD"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#9ED1BD"
    on-primary: "#00382A"
    primary-container: "#1B4D3E"
    on-primary-container: "#BAEED9"
    secondary: "#FFB77D"
    on-secondary: "#4D2600"
    secondary-container: "#6E3900"
    on-secondary-container: "#FFDCC3"
    tertiary: "#FAB6AC"
    on-tertiary: "#4E241E"
    tertiary-container: "#673831"
    on-tertiary-container: "#FFDAD5"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#131412"
    on-background: "#E4E2DF"
    surface: "#131412"
    surface-dim: "#131412"
    surface-bright: "#393938"
    surface-container-lowest: "#0E0E0D"
    surface-container-low: "#1B1C1A"
    surface-container: "#1F201E"
    surface-container-high: "#2A2A28"
    surface-container-highest: "#343533"
    on-surface: "#E4E2DF"
    surface-variant: "#404945"
    on-surface-variant: "#C0C9C3"
    outline: "#8A938E"
    outline-variant: "#404945"
    inverse-surface: "#E4E2DF"
    inverse-on-surface: "#30312F"
    inverse-primary: "#376757"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

Rakus pairs **Plus Jakarta Sans** for headings and page titles with **Instrument Sans** for crisp, legible body copy and form labels, and **Spline Sans Mono** for all IDR currency figures, percentages, gramasi, and formula breakdowns. Every numeric figure uses `tabular-nums` so columns of prices align cleanly.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-lg:
    fontFamily: "Spline Sans Mono"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop screens use a **Fixed-Max-Width Grid** (`max-w-6xl`, centered) beneath a full-width top horizontal navigation bar. Mobile screens (`390px`) use a **Fluid Grid** with `16px` horizontal page margins and a fixed bottom navigation bar. All spacing derives from a strict `4px` / `8px` base unit.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

Rakus relies on **Tonal Layering** and **Low-Contrast Outlines** rather than drop shadows. The base page sits on `surface` (`#FBF9F6`), grouped sections sit on `surface-container-low` (`#F5F3F0`), and interactive cards or summary rails sit on `surface-container-lowest` (`#FFFFFF`) framed by a `1px` `outline-variant` border. Sticky headers and summary rails use solid surface fills without backdrop blur.

## Shapes

Corners are soft and tactile—approachable for daily UMKM bookkeeping without feeling childish. Cards use `12px` (`md`), inputs and buttons use `8px` (`DEFAULT`), and filter chips or status badges use `full` (`9999px`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and functional. Interactive state changes (toggles, row hover, tab switches) complete in `100ms` so data entry feels immediate. Drawers and modal sheets enter in `220ms` with a decelerating curve. Nothing loops or bounces.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, practical, and direct—like a smart business partner helping an UMKM owner check their numbers. Avoid stiff corporate accounting jargon where plain Indonesian works.
- **Capitalisation:** Sentence case for all headings, labels, and buttons (e.g., "Simpan resep", "Tambah bahan baku").
- **Terminology:** Use consistent Indonesian UMKM terms: **HPP** (Harga Pokok Penjualan), **Harga Jual**, **Margin Kotor**, **Bahan Baku**, **Biaya Operasional**, **Porsi / Unit**.
- **Numbers & currency:** Format Indonesian Rupiah as `Rp 18.500` (dot thousand separator, no `,00` decimals for whole numbers). Percentages use one decimal when needed (`38,5%`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
