# project2 — Project Plan

**Status**: Approved
**Created**: 2026-12-09  
**Mode**: Manual

## 1. Project Summary

Create a JavaScript/React single-page sales website for fictional comics and manga. Keep the existing comic-themed product-card layout while adding routed product browsing, reusable product cards and detail modals, and an in-memory cart with New York sales tax calculations.

## 2. Confirmed Requirements

- Project name: `project2`.
- Use JavaScript and React, following the existing React Router approach.
- Keep the comic-themed responsive card layout and navigation.
- Use React Router for Home (`/`), Comics (`/comics`), Cart (`/cart`), About (`/about`), and not-found routes.
- Show at least nine products on each product browsing route: the home page shows all sample products and the comics page shows at least nine comic products.
- Reuse a product card component (`card.js`) with props for all product entries.
- Let users open a reusable product detail modal (`modalwindow.js`) from each card; include the image, image name, and a short description.
- Let users choose quantities and add items to an in-memory shopping cart.
- Show cart items, subtotal, New York sales tax at 8.16%, and a dynamically calculated total.
- No backend, sign-in, or persistent datastore is needed.
- Keep a simple comic-inspired palette with charcoal as the primary color and one warm accent, plus neutral colors.
- Support responsive layouts at three or more breakpoints.

## 3. Services & Architecture

- **Frontend (`frontend`)**: React SPA using JavaScript and React Router for `/`, `/comics`, `/cart`, `/about`, and a wildcard not-found route.
- **Catalog data**: Static in-app sample data with at least nine comics and nine manga; no API or server calls.
- **Reusable UI**: `card.js` renders products from props, and `modalwindow.js` renders the selected product details from props.
- **State and interactions**: React state manages card quantities, selected-product modal state, cart contents, and cart quantity changes.
- **Reference**: Follow Homework5's separation of the app shell, navigation, page components, and product data. Use its existing React Router pattern.
- **Backend/services**: None.

## 4. Data & Storage

- **Data store**: No datastore required.
- Use static product records with title, creator, category, price in cents, image URL/name, and short description.
- Cart contents are transient React state; do not implement ordering, inventory, customer profiles, or persistence.
- Calculate subtotal in cents, round NY sales tax (8.16%) to cents, then calculate the total.
- Use safe placeholder or appropriately licensed image references for sample product artwork.

## 5. Pages & Navigation

- **Home (`/`)**: Show the hero/banner, search, product grid with at least nine products, and a short information section. Search should locate a matching title and highlight/scroll to its card.
- **Comics (`/comics`)**: Show at least nine comic products using the same product-card and modal components.
- **Cart (`/cart`)**: Show selected items, quantities, line totals, subtotal, 8.16% NY sales tax, and total; allow quantity updates and item removal.
- **About (`/about`)**: Retain the centered page heading and two-column story/information layout from Homework5, adapted to a general comic-and-manga catalog. Avoid inventing real contact details.
- **Not found (`*`)**: Retain Homework5's 404 message layout and a link back to Home.
- **Shared shell**: Reuse the navbar/footer placement; provide a Go to Cart link with the current item count.

## 6. Design System & UI

- **Component Library**: None; use plain React components and semantic HTML.
- Preserve the comic-book theme and product-card composition: full-width navigation bar, hero area, responsive multi-column cards, bold comic lettering, charcoal primary color, one warm accent, neutral surfaces, and halftone texture.
- Use meaningful semantic elements and stable class hooks; maintain the reference layout's cover image, category badge, centered title/creator/price, quantity selector, and Add to Cart button.
- Keep layout responsive at three or more breakpoints, including an adaptive product grid and About page.

## 7. Acceptance Criteria

- The app runs as a React SPA and Home, Comics, Cart, About, and wildcard routes render and link correctly.
- Home and Comics each render at least nine products; product cards are reusable and open a shared detail modal.
- Product quantity selection and add-to-cart update React state.
- Cart subtotal, 8.16% NY sales tax, and total are calculated correctly and update when quantities change or items are removed.
- The page retains the comic theme and responsive product-card layout across at least three breakpoints.
- No backend, authentication, or persistent datastore is present.
