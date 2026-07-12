# AI Ops Dashboard

A component library and dashboard UI for an internal AI operations tool, built to demonstrate a Figma to production code workflow for enterprise AI and analytics platforms (in the style of OpenWebUI, LiteLLM Admin UI, and Arize style observability dashboards).

## Why this project exists

This was built as a portfolio piece specifically for Senior Frontend UI/UX Developer roles that require translating Figma designs into production ready interfaces for internal AI tooling. It demonstrates:

- A documented design token system (color, type, spacing) implemented as CSS custom properties, mirroring how a real Figma design system would map to code
- Reusable, composable components (metric cards, status badges, data tables, charts) rather than one-off page markup
- A live-updating "token stream" component as the signature interaction, reflecting the real time nature of LLM usage monitoring
- Responsive layout and visible keyboard focus states, addressing accessibility and cross browser expectations called out in enterprise frontend roles
- Clean separation between design tokens, components, mock data, and pages, so the structure reads the way a production app would be organized

## Design to code process

1. **Design phase** — Wireframed the dashboard, model table, and usage chart views in Figma, defining a small token system (6 core colors, 2 type families, a consistent spacing scale) so the file reads as a real internal design system rather than a single screen.
2. **Token extraction** — Translated the Figma color styles, type styles, and spacing tokens directly into `src/tokens.css` as CSS custom properties, so every component pulls from the same source of truth.
3. **Component build** — Implemented each Figma component (metric card, status badge, table row, nav item) as its own React component with prop driven variants, matching the states defined in the Figma file (default, hover, loading, empty, error).
4. **Assembly** — Composed the components into the Dashboard page, matching the Figma layout grid and spacing exactly.

## Stack

- React 18 + TypeScript
- Vite
- Recharts for the usage chart
- No CSS framework, hand rolled design tokens and component level CSS to keep full control over the design system (matches "theming and configuration based customization" expectations for extending existing enterprise apps)

## Getting started

```bash
npm install
npm run dev
```

## Structure

```
src/
  tokens.css              Design tokens (color, type, spacing, radius, shadow)
  index.css                Global resets and base styles
  components/
    Sidebar.tsx             Primary nav
    Topbar.tsx               Breadcrumb, search, user
    MetricCard.tsx           KPI tile with trend indicator
    StatusBadge.tsx          Status pill (healthy, degraded, error)
    ModelTable.tsx            Model registry table
    UsageChart.tsx            Cost and token usage over time
    TokenStream.tsx           Signature element, live request ticker
  data/
    mockModels.ts             Sample model registry data
    mockUsage.ts               Sample usage and cost time series
  pages/
    Dashboard.tsx              Main dashboard page assembly
  App.tsx
  main.tsx
```

## Notes for interview discussion

- Every color and spacing value traces back to a named token, not a hard coded hex, so a design system update only requires changing `tokens.css`
- `StatusBadge` and `MetricCard` both accept a `variant` prop, mirroring how Figma component variants map to code, rather than writing a new component per status color
- The `TokenStream` component uses `prefers-reduced-motion` to disable its scrolling animation, and all interactive elements have visible focus states
