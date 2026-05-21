# ProductHub – Product Dashboard

A responsive, accessible single-page application built with React and TypeScript that allows operations users to manage and explore products.

🔗 **Live Demo:** [product-dashboard-lac.vercel.app]  
📦 **Repo:** [github.com/Chisomworlu12/product-dashboard.git]

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** – build tool
- **React Router v7** – client-side routing
- **TanStack Query (React Query)** – data fetching, caching, refetch on focus
- **Tailwind CSS v4** – styling
- **Recharts** – brand chart visualization
- **Axios** – HTTP client
- **Vitest** + **React Testing Library** – unit/integration tests

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/Chisomworlu12/product-dashboard.git
cd product-dashboard
npm install
```

### Run Development Server

```bash
npm run dev
```

### Run Tests

```bash
npm run test
```

### Build for Production

```bash
npm run build
```

---

## Demo Credentials

Username: admin
Password: password123

---

## Features

### Core

- ✅ `/products` – paginated product list (10 per page)
- ✅ `/product/:id` – product detail page
- ✅ Text search by product name
- ✅ Filter by category, brand, min/max price
- ✅ Sort by createdAt (newest/oldest) and price
- ✅ Loading, error, and empty states with retry
- ✅ Fully responsive (mobile + desktop)
- ✅ Accessible – semantic HTML, keyboard navigation, labelled form controls

### Stretch Goals

- ✅ Auth mock – fake login with token stored in localStorage, protected routes
- ✅ Add product form – client-side validation, success state
- ✅ Brand chart – bar chart of top 10 brands by product count (Recharts)
- ✅ Tests – 5 unit/integration tests with Vitest + RTL

---

## Project Structure

---

```
src/
├── api/              # All API calls (products.ts)
├── components/       # Reusable UI components
│   └── ui/           # Spinner, ErrorState, EmptyState
├── context/          # Auth context provider
├── hooks/            # React Query hooks + useAuth
├── pages/            # LoginPage, ProductsPage, ProductDetailPage
├── router/           # ProtectedRoute
└── test/             # Vitest + RTL tests
```

The folder structure follows a strict **separation of concerns** principle:

- **`api/`** — all network calls are centralized here. If the API changes, only one file needs updating.
- **`components/`** — reusable UI pieces shared across multiple pages. The `ui/` subfolder holds the most generic stateless components (Spinner, ErrorState, EmptyState) with no business logic.
- **`context/`** — global auth state that needs to be accessible across the entire app, kept separate from components for clarity.
- **`hooks/`** — all React Query data fetching logic lives here so pages stay clean and don't mix UI with data concerns.
- **`pages/`** — full page components tied to a route. They compose smaller components together but contain no business logic themselves.
- **`router/`** — routing utilities like `ProtectedRoute` are isolated so `App.tsx` stays lean and readable.
- **`test/`** — all tests in one place, easy to locate and run.

> The goal: if you need to find or change something, you should know exactly which folder to look in without searching.

---

## Design Decisions

### Data Fetching

- React Query handles all fetching, caching, and background refetching
- `staleTime: 5 minutes` – avoids unnecessary refetches
- `refetchOnWindowFocus: true` – data stays fresh when switching tabs
- `placeholderData` – keeps previous page data visible while next page loads (no flicker)

### State Management

- No Zustand or Redux – kept intentionally simple
- React Query for all server/async state
- `useState` for local UI state (filters, pagination)
- Context API for auth only

### Filtering & Sorting

- Search and category filter hit the API directly (server-side)
- Brand and price filters applied client-side via `useMemo`
- All filters reset page to 1 to avoid empty pages

### Auth

- Fake login with hardcoded credentials
- Token stored in localStorage – persists on refresh
- Protected routes redirect to `/login` if no token found

### Accessibility

- All form inputs have associated labels (`htmlFor` + `id`)
- `sr-only` labels for screen readers where visual label is omitted
- Product cards are keyboard navigable (`tabIndex`, `onKeyDown`, `role="button"`)
- Semantic HTML throughout (`nav`, `main`, `h1`, `button`)

---

## Trade-offs

| Decision                         | Trade-off                                                  |
| -------------------------------- | ---------------------------------------------------------- |
| Client-side brand/price filter   | Filters only current page, not all 194 products            |
| Fake auth with localStorage      | Not secure – for demo purposes only                        |
| DummyJSON `/products/add`        | Returns a fake ID – not persisted on the server            |
| No pagination on category filter | DummyJSON category endpoint has limited skip/limit support |

---

## What I'd Do Next With More Time

- Add proper backend authentication with JWT refresh tokens
- Implement server-side brand and price filtering when API supports it
- Add optimistic updates for the add product form
- Increase test coverage – error states, detail page, auth flow
- Add skeleton loaders instead of spinner for better perceived performance
- Implement infinite scroll as an alternative to pagination
- Add product edit and delete functionality
