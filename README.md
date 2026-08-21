# ORYZO — Gaming Shop UI

A modern, responsive gaming e-commerce storefront built with React and Vite. This project is a fully client-side front-end application featuring product browsing, a shopping cart, a checkout flow, and a light/dark theme.

> **Note on repository name:** This repository is published as `oryzo-ai-dashboard`. The application itself is a gaming shop UI; the README describes the project as it actually exists in the source code.

## Project Overview

ORYZO is a single-page React application that presents a gaming products storefront. It includes a public-facing store (home, shop, product details), informational pages (about, services, contact), and a shopping experience (cart, checkout, order confirmation). All application state — cart contents and theme preference — is persisted in the browser via `localStorage`. There is no backend; the checkout flow is a front-end simulation and does not process real payments.

## Features

- **Multi-page SPA** with client-side routing via React Router v6
- **Code splitting** — pages are lazily loaded with `React.lazy` and `Suspense`
- **Product catalog** with categories, ratings, discounts, and featured/best-seller flags
- **Shopping cart** with add, remove, quantity update, subtotal, and item count
- **Slide-in cart drawer** for quick access without leaving the page
- **Checkout flow** (`/checkout`) and order confirmation page (`/order-success`)
- **Light / dark theme** toggle, persisted across sessions
- **Responsive layout** styled with modular CSS
- **Animated background** and scroll-reveal effects
- **Loading spinner** and a custom 404 page
- **ESLint** configured for code quality

## Tech Stack

- **React 18** — UI library
- **Vite 5** — build tool and dev server
- **React Router DOM 6** — routing
- **PropTypes** — runtime prop validation
- **ESLint 9** — linting

## Project Structure

```text
.
├── public/
│   ├── images/products/        # Product images
│   └── vite.svg
├── src/
│   ├── assets/                 # Static assets (e.g. react.svg)
│   ├── components/             # Reusable UI components
│   ├── context/                # Cart and Theme context providers
│   ├── data/                   # Static product data
│   ├── hooks/                  # Custom hooks (e.g. useScrollReveal)
│   ├── pages/                  # Route pages (Home, Shop, Cart, ...)
│   ├── App.jsx                 # Routes and layout
│   ├── main.jsx                # App entry point
│   ├── index.css               # Global styles
│   └── App.css
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
└── README.md
```

## Installation

Requires **Node.js 18+** and npm.

```bash
npm install
```

## Running Locally

Start the Vite development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (Vite prints the actual URL on start).

## Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Lint

```bash
npm run lint
```

## Environment Variables

This project does **not** require any environment variables to run locally or to build. No `.env` file is needed.

## Live Demo

The project can be deployed to Vercel by connecting this GitHub repository. After deployment, update this section with the live URL.

## GitHub Repository

https://github.com/<your-username>/oryzo-ai-dashboard

## License

This project is provided for portfolio/demonstration purposes.
