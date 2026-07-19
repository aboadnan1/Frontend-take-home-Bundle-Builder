# Bundle Builder

A production-quality React application that recreates a multi-step security system bundle builder experience from a Figma design.

## Project Overview

This app is a data-driven bundle builder and review panel prototype. Shoppers can choose cameras, a monitoring plan, sensors, and accessories across a four-step accordion builder. The review panel updates live as variants and quantities change, and the configuration can be saved for later using browser persistence.

## Features

- Four-step accordion builder with one active step at a time
- Data-driven product cards sourced from `src/data/products.json`
- Variant selector with per-variant quantity tracking
- Quantity steppers connected across product cards and review panel
- Live review panel grouped by category: Cameras, Plan, Sensors, Accessories
- Automatic total calculation including compare subtotal, savings, shipping, and grand total
- LocalStorage persistence for saved configurations
- Responsive layout for desktop, tablet, and mobile
- Accessible markup with semantic HTML, keyboard support, and visible focus states
- Tailwind CSS styling with reusable UI components
- Performance optimizations using `React.memo`, `useMemo`, and `useCallback`

## Tech Stack

- React 19
- Vite
- TypeScript
- Tailwind CSS
- React Context + `useReducer`

## Folder Structure

```
src/
  components/      # Reusable UI components
  context/         # Builder state provider and hooks
  data/            # JSON-driven product payload
  hooks/           # Custom hooks for review and quantity state
  reducers/        # Reducer and action definitions
  types/           # Shared TypeScript interfaces and types
  utils/           # Helper functions for totals, storage, and builder state
  App.tsx          # Main application layout and wiring
  main.tsx         # Application bootstrap
```

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

## Running the Project

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

> Note: Do not open `index.html` directly from the file system or serve this repository with a plain static file server. The dev experience relies on Vite to transform TypeScript modules correctly. If you see a browser error like `Failed to load module script: Expected a JavaScript-or-Wasm module script but the server responded with a MIME type of "application/octet-stream"`, start the app with `npm run dev` or `npm run preview` instead.

## Architecture Decisions

- The app uses a single source of truth in React Context with a `useReducer` store for state updates.
- All UI is driven from JSON product data, keeping component rendering dynamic and configurable.
- Reusable, presentational components are separated from business logic to keep the UI layer clean.
- Derived data such as review groups and totals are computed in hooks/utilities rather than being stored in state.
- The accordion is controlled by the current step in state, ensuring a consistent active panel across the app.

## State Management

- `BuilderState` includes `currentStep`, `products`, `selectedVariants`, and `quantities`.
- `selectedVariants` tracks the currently active variant per product, while `quantities` tracks per-product or per-variant quantities.
- The reducer supports step changes, variant selection, quantity changes, load/save configuration, and reset.
- The review panel is built from derived state using utility functions, avoiding duplicated sources of truth.
- Persistence is implemented via `localStorage` and restored on app initialization.

## Tradeoffs

- The app focuses on UI state and behavior rather than backend integration; the product data is loaded from a local JSON file rather than a remote API.
- The card component uses a generic `as` prop for flexibility, but the current implementation supports only a limited set of intrinsic elements.
- A full test suite was not included, as the current phase prioritized architecture, build validation, and UI behavior.

## Future Improvements

- Add end-to-end or integration tests for interaction flows and persistence behavior.
- Expand the review panel with editable line-item controls and subtotal breakdowns.
- Add a backend API or CMS data source for product catalog loading.
- Refine the responsive layout further to match exact mobile and tablet design spacing.
- Add animations and visual polish for transitions between step changes.
