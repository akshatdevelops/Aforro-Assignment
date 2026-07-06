# Aforro — React Assignment

A React (JavaScript, no TypeScript) app built with Vite. It has two parts:

1. **Dashboard UI** — a sales dashboard matching the provided Figma/design reference (sidebar navigation, stat cards, charts, top products, sales-by-country map, volume vs service level).
2. **Users Table** — fetches data from `https://jsonplaceholder.typicode.com/users` and displays it in a searchable, sortable, filterable table.

No external CSS frameworks (no Bootstrap/Tailwind) — all styling is hand-written plain CSS, organized per component (`Dashboard.css`, `Sidebar.css`, `Topbar.css`, `UsersTable.css`, `layout.css`).

## Project Setup

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
# App runs at http://localhost:5173

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

### Dependencies used
- `react`, `react-dom` — core
- `react-router-dom` — client-side routing between the Dashboard (`/`) and Users table (`/users`)
- `recharts` — chart rendering (line, bar, area charts) for the dashboard visualizations
- No CSS framework — all styling is custom CSS in plain `.css` files imported per component

## Features Implemented

### Part 1 — Dashboard UI
- Sidebar with brand logo, navigation links (Dashboard, Users, Leaderboard, Order, Products, Sales Report, Messages, Settings, Sign Out), and a "Dabang Pro" upgrade promo card
- Top bar with page title, search input, language selector, notification bell, and profile section
- Today's Sales summary card with 4 stat tiles (Total Sales, Total Order, Product Sold, New Customers) and an Export button
- Visitor Insights multi-line chart (Loyal / New / Unique customers)
- Total Revenue bar chart (Online vs Offline sales, by day of week)
- Customer Satisfaction area/line chart comparing Last Month vs This Month
- Target vs Reality bar chart with Reality Sales / Target Sales summary values
- Top Products list with progress bars and percentage badges
- Sales Mapping by Country (simplified map visualization with colored markers)
- Volume vs Service Level bar chart
- **Fully mobile responsive**: sidebar collapses into a slide-out drawer with a hamburger toggle below 900px; card grids stack into single columns on small screens; the users table converts to stacked cards on mobile

### Part 2 — API Integration & Data Table
- Fetches user data from `jsonplaceholder.typicode.com/users` using the native Fetch API inside a `useEffect`
- Displays Name, Email, Company Name, and City columns
- **Search** — filters by name or email as you type
- **Sort** — sort by name A–Z or Z–A via a dropdown
- **Filter** — filter by city via a dropdown populated dynamically from the fetched data
- **Loading state** — animated spinner while the request is in flight
- **Error state** — friendly error message with a "Try Again" retry button if the fetch fails
- **Empty state** — message shown when search/filter combination returns no results
- Responsive table that becomes stacked label/value cards on narrow screens

## Assumptions & Decisions
- The Figma file itself could not be opened directly in this environment, so the dashboard UI was built to match the provided reference screenshot/image as closely as possible (layout, spacing, card structure, color palette, and chart types).
- Chart data (Visitor Insights, Total Revenue, Customer Satisfaction, Target vs Reality, Volume vs Service Level) is static/mocked sample data shaped to resemble the reference design, since no data source was specified for the dashboard charts.
- The "Sales Mapping by Country" widget is implemented as a simplified custom SVG/marker visualization rather than a full interactive geo-map library, to keep the bundle dependency-light while preserving the visual structure from the design.
- Sidebar links other than Dashboard and Users (Leaderboard, Order, Products, Sales Report, Messages, Settings, Sign Out) are present for visual/navigational completeness per the design but do not have dedicated pages built out, since only the Dashboard and the Users table were in scope per the assignment brief.
- `recharts` was chosen for chart rendering since it works well with plain React (no extra config) and produces the line/bar/area chart types needed to match the design.

## Project Structure

```
src/
  App.jsx             # Router + shell layout
  Sidebar.jsx/.css    # Left navigation
  Topbar.jsx/.css     # Header bar
  Dashboard.jsx/.css  # Part 1 — dashboard UI
  UsersTable.jsx/.css # Part 2 — API table with search/sort/filter
  layout.css          # App shell base styles
```
