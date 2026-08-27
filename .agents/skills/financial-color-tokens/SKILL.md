---
name: financial-color-tokens
description: >-
  Financial semantic color token conventions for this dashboard. Use when
  editing chart colors, KPI badges, index.css theme tokens, or adding a new
  financial indicator. Governs --chart-income, --chart-outcome, --chart-profit
  and their badge variants.
---

# Financial Semantic Color Tokens

## Objective

Keep income, outcome, and profit colors consistent and Tailwind-addressable. Do not use generic `--chart-1` through `--chart-5` for those meanings.

## Inputs

- `frontend/src/index.css` (`:root`, `.dark`, `@theme inline`)
- KPI and chart components under `frontend/src/components/dashboard/`
- Any new financial indicator UI

## Expected output

- Semantic tokens defined in `:root` and `.dark`
- Matching `--color-*` registrations inside `@theme inline`
- Components using Tailwind utilities or `var(--color-chart-*)` for Recharts

## Token inventory

| Meaning | Source tokens | Tailwind / Recharts form |
|---------|---------------|--------------------------|
| Income | `--chart-income`, `--income-badge`, `--income-badge-fg` | `bg-income-badge`, `var(--color-chart-income)` |
| Outcome | `--chart-outcome`, `--outcome-badge`, `--outcome-badge-fg` | `bg-outcome-badge`, `var(--color-chart-outcome)` |
| Profit | `--chart-profit`, `--profit-badge`, `--profit-badge-fg` | `bg-profit-badge`, `var(--color-chart-profit)` |

## Rules

1. Register every financial token in `@theme inline` as `--color-<name>: var(--<name>)`.
2. In JSX class names, use `bg-income-badge` / `text-income-badge-fg`, not `bg-[var(--income-badge)]`.
3. In Recharts inline styles, use `var(--color-chart-income)` (not `var(--chart-income)`).
4. Dark mode is automatic via `.dark`. Do not add per-component dark overrides.

## Acceptance criteria

- [ ] Financial tokens are registered in `@theme inline`
- [ ] Chart `Line` strokes use `var(--color-chart-{concept})`
- [ ] KPI badges use Tailwind semantic utilities
- [ ] No leftover `var(--chart-income|outcome|profit)` or `bg-[var(--*-badge)]` in JSX
- [ ] `npm run build` in `frontend/` passes
