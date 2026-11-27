# Quick Hospital India — Admin Console

A responsive React 18 + Vite admin dashboard for Quick Hospital India's billing and patient management operations.

## Tech Stack

- **React 18** (functional components, hooks)
- **Vite 5** (build tool + dev server)
- **CSS Modules** (all component styles scoped)
- No external UI libraries

## Prerequisites

- Node.js **18** or later
- npm (bundled with Node)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview
```

## Component Structure

```
src/
├── main.jsx                      Entry point – mounts React app
├── App.jsx                       Root shell: sidebar + header + view switcher
├── components/
│   ├── Sidebar.jsx               Desktop persistent nav + mobile top bar + menu toggle
│   ├── Sidebar.module.css
│   ├── Header.jsx                Page title/subtitle landmark, changes per view
│   ├── Header.module.css
│   ├── SummaryCard.jsx           Reusable metric card (title, value, description)
│   ├── SummaryCard.module.css
│   ├── TransactionTable.jsx      Accessible scrollable table with zebra rows
│   ├── TransactionTable.module.css
│   ├── StatusBadge.jsx           Colour-coded + text status indicator
│   ├── StatusBadge.module.css
│   └── views/
│       ├── DashboardView.jsx     3 summary cards + recent 10 transactions
│       ├── DashboardView.module.css
│       ├── SalesView.jsx         Paid-only totals + paid transactions table
│       ├── SalesView.module.css
│       ├── TransactionsView.jsx  Full 48-row table with status filter buttons
│       └── TransactionsView.module.css
├── hooks/
│   └── useDashboardData.js       Fetches transactions.json + patients.csv; derives metrics
├── utils/
│   └── format.js                 formatINR (en-IN locale), formatDate helpers
└── styles/
    ├── base.css                  Global reset + CSS custom properties (design tokens)
    └── App.module.css            App shell grid layout
```

## Data Sources & Metric Rules

| Metric | Source | Rule | Expected |
|---|---|---|---|
| Total Sales | `public/data/transactions.json` | Sum of `amount_inr` where `status === "Paid"` | **Rs 88,860** |
| Active Patients | `public/data/patients.csv` | Count rows where `patient_status === "Active"` | **15** |
| Pending Transactions | `public/data/transactions.json` | Count rows where `status === "Pending"` | **6** |

Dataset: 48 transactions (39 Paid, 6 Pending, 3 Refunded), 18 patients (15 Active, 3 Inactive).

## Accessibility

- Semantic HTML landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<table>`
- `aria-current="page"` on the active nav button
- `aria-expanded` / `aria-controls` on the mobile menu toggle; Escape key closes it
- `scope="col"` on all `<th>` elements
- `tabIndex={0}` on the scrollable table wrapper (keyboard scrollable)
- Visible `:focus-visible` outlines on all interactive elements
- "Skip to main content" skip link (visible on focus)
- Status badges show text, not colour alone

## Responsive Breakpoints

| Width | Behaviour |
|---|---|
| ≥ 1440px | Persistent 15rem navy sidebar, 3-column card grid, full table |
| 1024–1439px | Sidebar narrows to 12rem, cards remain 3-column |
| 768–1023px | Sidebar still persistent but narrower; cards 3-column; table scrolls in panel |
| < 768px | Sidebar hidden; top bar with Menu toggle button; cards stacked 1-column; table in horizontal-scroll container |

## Known Limitations

- No persistent authentication or user accounts — this is a UI prototype only.
- Screen recording (TC-30) must be created manually by the developer.
- Data is loaded from static JSON/CSV via `fetch`; no backend or real-time updates.
