# NextStore

Online store built with **Next.js 16**, **React 19**, **Redux Toolkit**, and **Tailwind CSS 4**.  
Product data is fetched from [FakeStore API](https://fakestoreapi.com/).

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Production build
npm run build
npm start

# Lint
npm run lint
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Tech Stack

| Library | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) | App Router, SSG, Proxy (middleware) |
| [React 19](https://react.dev/) | UI rendering |
| [TypeScript 5](https://www.typescriptlang.org/) | Static typing |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [Redux Toolkit](https://redux-toolkit.js.org/) | Global state management |
| [RTK Query](https://redux-toolkit.js.org/rtk-query/overview) | Data fetching & caching |
| [React Redux 9](https://react-redux.js.org/) | React bindings for Redux |
| [next-themes](https://github.com/pacocoursey/next-themes) | Dark / light mode |
| [lucide-react](https://lucide.dev/) | Icons |
| [class-variance-authority](https://cva.style/) | Component variant styling |
| [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge) | Conditional class merging |
| [tailwindcss-animate](https://github.com/jamiebuilds/tailwindcss-animate) | CSS animations |
| [@radix-ui/react-slot](https://www.radix-ui.com/) | Polymorphic component composition |
| [ESLint 9](https://eslint.org/) | Code linting |

## Features

- **Authentication** — register / login with per-user sessions (localStorage mock)
- **Route protection** — unauthenticated users are redirected to `/login` via Next.js proxy
- **Product catalog** — browse, filter by category, sort by price, paginate
- **Product detail pages** — statically generated at build time (SSG with `generateStaticParams`)
- **Shopping cart** — add, remove, adjust quantity; persisted per user in localStorage
- **Order history** — orders saved to localStorage per user; viewable on `/orders`
- **Checkout flow** — form with simulated processing, order confirmation with order ID
- **Dark / light theme** — toggle in navbar and auth pages, persisted across sessions
- **Responsive design** — mobile-first layout with Tailwind CSS

## Architecture

```
app/                          ← Pages (App Router)
├── (auth)/login/             ← Login page
├── (auth)/register/          ← Register page
├── cart/                     ← Shopping cart
├── checkout/                 ← Checkout flow
├── orders/                   ← Order history
├── products/[id]/            ← Product detail (SSG)
├── page.tsx                  ← Product listing (home)
└── layout.tsx                ← Root layout (providers, navbar)

components/
├── features/                 ← Feature-specific components
│   ├── auth/                 ← AuthLayout
│   └── products/             ← ProductCard, ProductDetails, CategoryFilter, SortSelect
├── shared/                   ← Navbar, Pagination, ThemeToggle
├── ui/                       ← Button, Input, Spinner (design system)
├── providers.tsx             ← Redux store + localStorage hydration
└── theme-provider.tsx        ← next-themes wrapper

lib/
├── api.ts                    ← Server-side fetch helpers (SSG)
├── utils.ts                  ← cn() utility
├── hooks/                    ← useAuth, useCart, useOrders, useQueryParams
└── store/
    ├── store.ts              ← Redux store configuration
    ├── hooks.ts              ← Typed useAppDispatch / useAppSelector
    ├── features/auth/        ← Auth slice + mock auth logic
    ├── features/cart/        ← Cart slice
    ├── features/orders/      ← Orders slice
    └── services/             ← RTK Query (productsApi)

proxy.ts                      ← Route protection (Next.js 16 proxy)
```

### State Management

- **Redux Toolkit** manages auth, cart, and orders state
- **RTK Query** handles product data fetching with automatic caching
- **localStorage** persists cart and orders per user — data is hydrated on mount and saved on every state change via store subscription in `providers.tsx`
- On user switch (login/logout), the previous user's data is saved and the new user's data is loaded

### Authentication Flow

1. Users register/login → credentials stored in localStorage (password hashed)
2. `authSlice` stores `{ user, email, token }` in Redux + cookie
3. `proxy.ts` checks the cookie on every navigation — redirects unauthenticated users to `/login`
4. Cart and orders are scoped per user (`next-store-cart-{username}`, `next-store-orders-{username}`)
