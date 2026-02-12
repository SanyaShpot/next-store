# NextStore (Firebase Version)

Online store built with **Next.js 16**, **React 19**, **Redux Toolkit**, **Tailwind CSS 4**, and **Firebase**.  
Product data is fetched from [FakeStore API](https://fakestoreapi.com/).

## Key Features

- **Firebase Authentication** — Secure email/password login and registration.
- **Cloud Firestore** — User profiles, shopping carts, and order history persist across devices.
- **RTK Query** — Efficient data fetching and caching for both external API and Firestore.
- **Route Protection** — Smart redirection for unauthenticated users via `AuthGuard` and Middleware.
- **Optimistic UI** — Instant feedback for cart actions while syncing to Firestore in the background.

## Getting Started

### 1. Prerequisites
- Node.js 18+
- A Firebase project (free tier is fine)

### 2. Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. **Enable Authentication**: Go to Build > Authentication > Get Started > Enable **Email/Password**.
3. **Enable Firestore**: Go to Build > Firestore Database > Create Database > Start in **Test Mode**.
4. **Get Config**: Go to Project Settings > General > Your apps > Web app > Copy the config object.

### 3. Installation

```bash
# Clone the repository
git clone https://github.com/SanyaShpot/next-store.git
cd next-store

# Install dependencies
npm install
```

### 4. Environment Variables
Create a `.env.local` file in the root directory and add your Firebase config:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 5. Run Development Server

```bash
npm run dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Tech Stack

| Library | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) | App Router, SSG, Middleware |
| [Firebase SDK](https://firebase.google.com/) | Authentication & Firestore Database |
| [Redux Toolkit](https://redux-toolkit.js.org/) | Global state management |
| [RTK Query](https://redux-toolkit.js.org/rtk-query/overview) | Data fetching (FakeStore & Firestore) |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [lucide-react](https://lucide.dev/) | Icons |
| [react-hook-form](https://react-hook-form.com/) | Form handling (if applicable) |

## Architecture

```
app/                          ← Pages (App Router)
├── (auth)/                   ← Login / Register pages
├── cart/                     ← Shopping cart page
├── checkout/                 ← Checkout flow
├── orders/                   ← Order history
├── products/[id]/            ← Product detail (SSG)
├── layout.tsx                ← Root layout (Providers, AuthGuard)
└── page.tsx                  ← Home page (Product listing)

components/
├── features/                 ← Feature-specific components
│   ├── cart/                 ← CartItem, CartSummary
│   └── products/             ← ProductCard, CategoryFilter
├── shared/                   ← Navbar, Pagination, ThemeToggle
├── ui/                       ← Reusable UI components
├── auth-guard.tsx            ← client-side route protection
└── providers.tsx             ← Redux & Auth context provider

lib/
├── firebase.ts               ← Firebase initialization
├── cookies.ts                ← Session cookie helpers
├── hooks/                    ← Custom hooks (useAuth, useCart, useOrders)
└── store/
    ├── services/             
    │   ├── firestoreApi.ts   ← RTK Query for Firestore
    │   └── productsApi.ts    ← RTK Query for FakeStore API
    └── features/             ← Redux slices (auth, cart, orders)

proxy.ts                      ← Middleware for server-side redirects
```

### Data Flow
1. **Auth**: `providers.tsx` listens to `onAuthStateChanged`. When a user logs in, it pushes their user info to Redux and sets a session cookie for middleware.
2. **Cart/Orders**:
   - **Read**: `useCart` / `useOrders` hooks use RTK Query (`firestoreApi`) to fetch data from Firestore `users/{uid}` collection.
   - **Write**: Actions use RTK Query mutations to write to Firestore. Redux slices act as a local cache for immediate UI updates (optimistic updates).
