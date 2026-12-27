# Decision log — Mini-shop (Task 3)

## 2026-12-23 — Navigation and state library

- **Did:** Recorded the initial stack choices; the student added React Router and integrated Redux Toolkit.
- **Options considered:** React Router, TanStack Router, or no router; navigation needs, setup cost, and existing experience. Redux Toolkit or Zustand; experience and the Task 4 query-library pairing.
- **Decision & justification:** The student chose React Router and Redux Toolkit because they have experience with and like both. They prefer declarative React Router for freedom in how to fetch data and use Redux Toolkit.
- **Concepts explained:** Task 4 pairs Redux with RTK Query and Zustand with TanStack Query.
- **TODO:** Explore store shape, persistence, and testing decisions before implementing them.

## 2026-12-24 — Static interface review

- **Did:** The student implemented their existing design ideas as a static interface and added routes; reviewed the changes and project checks. The student reported fixing the TypeScript configuration issue; the build has not yet been rechecked.
- **Options considered:** No design alternatives were discussed during this review; the student already had design ideas before implementation.
- **Decision & justification:** The student chose to implement their existing design ideas first, then add functionality gradually because this approach is easier for them.
- **Concepts explained:** None yet; review findings are pending discussion.
- **TODO:** Add application behavior and tests in later steps.
- **Skills used:** /review

## 2026-12-24 — Native cart dialog

- **Did:** The student asked course administrators on Discord whether calling `showModal()` through a React ref for the cart dialog is allowed.
- **Options considered:** Unresolved (not student's call) — no alternatives were discussed; the question concerned interpretation of the direct DOM access rule.
- **Decision & justification:** The student reports that the administrators confirmed `showModal()` may be used.
- **Concepts explained:** `showModal()` is a native dialog method called through a DOM reference.
- **TODO:** Keep the Discord response available for reviewers if needed.

## 2026-12-24 — Cart state shape

- **Did:** Planned the cart state; the student implemented cart actions and connected add-to-cart to the store.
- **Options considered:** Store product ID and quantity, or a product copy and quantity; consider where product details come from, synchronization, and persistence. Consider storing or deriving totals. Reading: `docs/state-management.md`, Redux Toolkit section.
- **Decision & justification:** The student chose to store only product ID and amount in each cart item, keeping products in one place for less desynchronization and cleaner data. Total price should be calculated rather than stored.
- **Concepts explained:** None yet.
- **TODO:** Decide on persistence separately and add localStorage support later.

## 2026-12-24 — Products and cart slices

- **Did:** The student created separate Redux slices, configured the store and connected catalog data.
- **Options considered:** A cart slice with products outside Redux, or separate product and cart slices; consider product data sources, consumers, updates, and looking up product details by ID. Reading: Feature 3 in `docs/TASK.md` and Redux Toolkit in `docs/state-management.md`.
- **Decision & justification:** The student chose separate slices because both the catalog and cart need product data while the cart stores only productId and quantity; they also see this as matching Feature 3.
- **Concepts explained:** None yet.
- **TODO:** Decide persistence in a later step.

## 2026-12-24 — Cart behavior

- **Did:** The student implemented add, remove and set-quantity reducers and connected add-to-cart from the product card through HomePage.
- **Options considered:** Step-based changes, setting a quantity, or passing a change amount; dispatch from the card or pass a callback from its parent. Consider manual input, validation, component reuse and testability. Reading: `docs/state-management.md`.
- **Decision & justification:** Existing items gain one when added; new items start at one. The minimum is one with separate removal. The student chose setQuantity with the new value so manual input and buttons can share it, with validation in the reducer and interface. They chose a callback via props for flexibility and easier testing.
- **Concepts explained:** Redux dispatch can be placed in the card or a parent; an optional callback may be absent.
- **TODO:** Restore the existing App test's Redux provider; connect cart display and remaining actions, add behavior tests, and decide persistence separately.
- **Skills used:** /review

## 2026-12-25 — Cart interface and derived values

- **Did:** The student connected cart items, quantity buttons, removal, item counts and total price to Redux; added selectors and price formatting. Reviewed the implementation and project checks.
- **Options considered:** Manual quantity input versus buttons; storing versus deriving totals; passing callbacks versus dispatching inside presentational components. Consider task requirements, reuse and testability.
- **Decision & justification:** The student dropped manual input because the task does not require it; quantities use plus and minus buttons. They calculate prices in cents, format with Intl.NumberFormat and retain parent-owned Redux interactions with callbacks.
- **Concepts explained:** Memoized selectors combine product and cart data; the existing test needs access to a Redux Provider.
- **TODO:** Restore the failing App test, cover cart behavior, resolve handling of missing product IDs, and decide the localStorage persistence approach.
- **Skills used:** /review, /state-review

## 2026-12-25 — Cart persistence

- **Did:** The student implemented localStorage loading, validation and saving through a Redux store subscription.
- **Options considered:** Store subscription, Redux middleware or React hook; consider synchronization, initialization and handling storage errors. Reading: `docs/state-management.md`.
- **Decision & justification:** The student chose `store.subscribe()` because they consider it a clear and suitable method. Invalid saved cart data falls back to the initial state.
- **Concepts explained:** A subscription can compare the current and previous cart references; parsing JSON alone does not validate its shape.
- **TODO:** Consider duplicate or missing product IDs in restored data; cover persistence behavior when tests are addressed.

## 2026-12-25 — Theme context

- **Did:** The student implemented a theme provider, toggle, and localStorage persistence; reviewed the implementation and checks.
- **Options considered:** Context for theme and Redux store for cart; consider change frequency, consumers, and selective subscriptions. Reading: `docs/context-api.md`.
- **Decision & justification:** The student chose Context for theme because it is a simple, inexpensive value that changes rarely. Context consumers re-render when the context value changes even if the part they need has not changed; Redux selectors let components subscribe to specific values and re-render when those selected values change, which matters for cart state. The student deferred memoization because ThemeProvider is at the root and has no other frequently changing state; they accepted potential initial theme flicker given the task's DOM restrictions.
- **Concepts explained:** None yet in this review.
- **TODO:** None for the Context-versus-store rationale.
- **Skills used:** /state-review

## 2026-12-26 — Product API integration

- **Did:** The student replaced mock products with FakeStore API requests, added loading and error states, refresh and retry, and synchronized the cart with successfully loaded products.
- **Options considered:** Mock versus API products; `createAsyncThunk` versus RTK Query; request state representation and where to initiate loading. These decisions were reported by the student after implementation.
- **Decision & justification:** The student chose `createAsyncThunk` for this learning stage, separate items and a discriminated request state to retain products during refresh, and loading in RootLayout because product data is needed throughout the application, including when entering on the About page. Cart data remains minimal and derived totals distinguish unknown from zero.
- **Concepts explained:** The student reports studying thunk lifecycle, error handling, condition, selectors and handling one action in multiple slices.
- **TODO:** Review the implementation and verify behavior, including API failures and cart restoration.

## 2026-12-27 — Test coverage and review

- **Did:** The student added unit, component, integration, and Playwright tests. Checks passed: 96 unit tests, 18 repeated E2E tests with two workers, and the standard E2E run with six workers (6 tests). Earlier six-worker runs timed out; the cause remains unconfirmed.
- **Options considered:** E2E page objects or inline selectors, and API stubbing or real requests. Testing reading: `docs/README.md`.
- **Decision & justification:** The student chose page objects to reuse locators and ease maintenance, and `page.route` to avoid dependence on the external API. They separated cart and theme journeys and used isolated Redux stores for component tests.
- **Concepts explained:** None during this review.
- **TODO:** None.
- **Skills used:** /review
