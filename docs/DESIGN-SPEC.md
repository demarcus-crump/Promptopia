# Design Specification

Design principles and visual guidelines for Promptopia.

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--bg-primary` | `#0a0e12` | Main background |
| `--bg-secondary` | `#151b22` | Cards, nodes |
| `--text-primary` | `#f0f4f8` | Headings, primary text |
| `--text-secondary` | `#9ca3af` | Labels, descriptions |
| `--accent-primary` | `#38bdf8` | Primary actions, links |
| `--accent-success` | `#6ee7b7` | Success states, completions |
| `--accent-caution` | `#fcd34d` | Warnings, Router agent |
| `--accent-info` | `#a78bfa` | Info states, Critic agent |
| `--border` | `#2d3748` | Borders, dividers |

## Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| Headlines | Space Mono | 40-64px | 700 |
| Subheadlines | Space Mono | 24-32px | 700 |
| Body | Poppins | 14-16px | 400 |
| Labels | Poppins | 12-14px | 500 |
| Code | Fira Code | 13px | 400 |

## Component Styling

### Nodes
- Border radius: 16px
- Padding: 24px
- Top border: 3px accent color
- Shadow: `0 8px 16px rgba(0, 0, 0, 0.15)`

### Buttons
- Border radius: 8px
- Padding: 14px 32px
- Hover: scale 1.03 + glow
- Active: scale 0.98

### Cards
- Background: `--bg-secondary`
- Border: 1px `--border`
- Border radius: 12px

## Animation Guidelines

| Type | Duration | Easing |
|------|----------|--------|
| Micro-interactions | 150ms | ease-out |
| Component transitions | 250ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Page transitions | 400-600ms | ease-in-out |

## Spacing Scale

- `4px` — Tight spacing
- `8px` — Default gap
- `12px` — Component padding
- `16px` — Section spacing
- `24px` — Card padding
- `32px` — Section margins
- `48px` — Page sections

## Dark Mode Only

This application uses a dark theme exclusively. No light mode is planned.

## Accessibility Notes

- All interactive elements have focus states
- Color contrast meets WCAG AA standards
- Icons paired with text labels where possible
