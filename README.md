# Lenskart Storefront Reconstruction

A responsive eyewear storefront demonstration built with React and Vite. It recreates the browsing and shopping experience with a curated product catalogue, frame-fit recommendations, a lens configurator, store discovery, and browser-persisted demo shopping flows.

> **Demo notice:** This is a front-end reconstruction for demonstration purposes, not a production commerce platform. Product and lens prices are illustrative. Login, orders, cart, wishlist, and store bookings are demo features; no real authentication, payment, or order processing is provided.

## Features

- **Storefront and catalogue:** Home page, editorial collections, eyeglasses and sunglasses listings, contact lenses, product details, filters, and search.
- **Shopping interactions:** Cart drawer and cart page, wishlist, product variants, and a sample checkout flow that records an order in the browser.
- **LensLab:** Configure a frame with a lens type, material, coatings, and optional add-ons while viewing an illustrative price breakdown.
- **FrameFit:** Compare a shopper's preferred frame measurements with catalogue dimensions and rank suggested frames. The score is a rough sizing aid, not optical or fit advice.
- **Store discovery:** Browse store locations on a Leaflet map using OpenStreetMap tiles and view demo appointment bookings.
- **Responsive interface:** Tailwind CSS styling with React Router navigation and Lucide icons.

## Tech stack

| Area | Technology |
|---|---|
| UI | React 19, JavaScript, Vite 6 |
| Styling | Tailwind CSS 4 with the Vite plugin |
| Routing | React Router 7 |
| Icons | Lucide React |
| Maps | Leaflet and OpenStreetMap tiles |
| Demo persistence | Browser `localStorage` |
| Firebase scaffolding | Firebase Web SDK (not currently wired into app flows) |

## Getting started

### Requirements

- Node.js 18+ (Node.js 20+ recommended for a current LTS runtime)
- npm

### Install and run locally

```bash
git clone https://github.com/Gowri369271/lenskart-rebuild.git
cd lenskart-rebuild
npm install
npm run dev
```

Vite prints a local development URL in the terminal (normally `http://localhost:5173`). Open it in a browser.

### Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production bundle in `dist/` |
| `npm run preview` | Serve the production bundle locally for a final check |

## Environment variables and Firebase

The app runs without environment variables. `.env.example` lists the Firebase Web SDK configuration keys; to use a local env file, copy it to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

The values are:

| Variable | Firebase web app config field |
|---|---|
| `VITE_FIREBASE_API_KEY` | `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `VITE_FIREBASE_APP_ID` | `appId` |

**Important:** `src/firebase.js` conditionally initializes Firebase Auth and Firestore when the required config is present, but the rest of the app does not currently import or use those exports. Login and application data still use demo logic and `localStorage`. Adding these variables alone does not enable Firebase-backed sign-in, sync, or persistence. Implement and secure those integrations before using real user data.

Vite embeds variables prefixed with `VITE_` into browser-delivered code. Treat them as public client configuration, not as server-side secrets. Never put private service-account credentials in a `VITE_*` variable.

## Deploying to Vercel

1. Import `Gowri369271/lenskart-rebuild` into a Vercel project.
2. Use the repository root as the project root.
3. Configure the project with:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Install command:** `npm install`
4. Add the Firebase variables only if you are developing the Firebase integration described above; they are not required to deploy the current demo.
5. Deploy. Vercel can create preview deployments for branches and production deployments from the configured production branch.

The app uses `BrowserRouter`. If direct navigation or refresh on a nested route returns a 404 in your hosting setup, configure an SPA fallback that serves `index.html` for app routes.

## Architecture

```mermaid
flowchart TD
    Browser[Browser]
    Entry[index.html]
    Main[src/main.jsx<br/>React root]
    Router[BrowserRouter]
    Store[StoreProvider<br/>src/context/StoreContext.jsx]
    App[src/App.jsx<br/>Shared shell and route table]

    subgraph Pages["Route pages (src/pages/)"]
        Home[Home and editorial]
        Catalogue[Shop, category and product pages]
        Fit[FrameFit]
        Lens[LensLab]
        Shopping[Cart, wishlist and profile]
        Stores[Store discovery]
    end

    subgraph Shared["Shared UI (src/components/)"]
        Navigation[Header and footer]
        Overlays[Search, cart and lens drawers]
        Feedback[Login modal and toast]
        Map[Leaflet map]
    end

    Data["Static catalogue and content<br/>src/data/"]
    Utils["FrameFit scoring utilities<br/>src/utils/"]
    Storage["Browser localStorage<br/>demo state"]
    Firebase["src/firebase.js<br/>optional initialization scaffold"]
    Remote["External product/editorial media<br/>and OpenStreetMap tiles"]

    Browser --> Entry --> Main --> Router --> Store --> App
    App --> Pages
    App --> Shared
    Catalogue --> Data
    Home --> Data
    Lens --> Data
    Fit --> Data
    Fit --> Utils
    Pages --> Store
    Shared --> Store
    Store <--> Storage
    Stores --> Map
    Map --> Remote
    Home --> Remote
    Catalogue --> Remote
    Firebase -. "not currently consumed by app flows" .-> Store
```

### Request and state flow

1. `src/main.jsx` mounts the React application, then wraps it in `BrowserRouter` and `StoreProvider`.
2. `src/App.jsx` renders the shared header, footer, overlays, and the page matching the current URL.
3. Pages and shared components read or update shopping and UI state through `useStore()` from `src/context/StoreContext.jsx`.
4. `StoreContext` initializes demo state from `localStorage` and writes updates back there. Catalogue and editorial content are imported from local JavaScript modules in `src/data/`.
5. FrameFit calculations are in `src/utils/frameFit.js`. Store locations are local data; the map loads tiles from OpenStreetMap. Product/editorial media is referenced from external image and video URLs.

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/shop` | All eyewear |
| `/eyeglasses` | Eyeglasses catalogue |
| `/sunglasses` | Sunglasses catalogue |
| `/contact-lenses` | Contact lenses |
| `/product/:id` | Product details |
| `/framefit` | FrameFit recommendations and comparison |
| `/lenslab` | Lens configurator |
| `/cart` | Cart and demo checkout |
| `/wishlist` | Saved products |
| `/profile` | Demo profile and order history |
| `/stores` | Store locations and demo bookings |

Unknown routes currently render the home page.

## Repository layout

```text
.
├── public/                 # Local brand and logo image assets
├── src/
│   ├── components/         # Shared navigation, cards, drawers, map, and UI
│   ├── context/            # StoreProvider and demo application state
│   ├── data/               # Product, lens, store, and editorial data
│   ├── pages/              # Route-level screens
│   ├── utils/              # FrameFit scoring and related helpers
│   ├── App.jsx             # Shared shell and route definitions
│   ├── firebase.js         # Optional Firebase initialization scaffold
│   ├── index.css           # Global styles and Tailwind entry
│   └── main.jsx            # React application entry point
├── .env.example            # Optional Firebase client config placeholders
├── index.html              # HTML document and Vite entry
└── vite.config.js          # React and Tailwind Vite plugins
```

## Demo data and limitations

- Cart, wishlist, demo users, profile, orders, FrameFit preferences, recent searches, and store bookings are held in the current browser's `localStorage`; they are not shared across browsers or devices.
- Authentication and checkout are simulations. Do not enter real passwords, payment details, prescriptions, or personal information.
- Product and editorial image/video URLs are external and may change or become unavailable. Store maps rely on the OpenStreetMap tile service and require an internet connection.
- Lens pricing and FrameFit scores are illustrative. Confirm prescriptions and product suitability with a qualified eye-care professional.
