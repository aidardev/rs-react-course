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
- **TODO:** Recheck the build; add application behavior and tests in later steps.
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
- **TODO:** Connect cart display and remaining actions; decide on persistence separately and add localStorage support later.

## 2026-12-24 — Products and cart slices

- **Did:** The student created separate Redux slices, configured the store and connected catalog data.
- **Options considered:** A cart slice with products outside Redux, or separate product and cart slices; consider product data sources, consumers, updates, and looking up product details by ID. Reading: Feature 3 in `docs/TASK.md` and Redux Toolkit in `docs/state-management.md`.
- **Decision & justification:** The student chose separate slices because both the catalog and cart need product data while the cart stores only productId and quantity; they also see this as matching Feature 3.
- **Concepts explained:** None yet.
- **TODO:** Connect remaining cart behavior and decide persistence in later steps.

## 2026-12-24 — Cart behavior

- **Did:** The student implemented add, remove and set-quantity reducers and connected add-to-cart from the product card through HomePage.
- **Options considered:** Step-based changes, setting a quantity, or passing a change amount; dispatch from the card or pass a callback from its parent. Consider manual input, validation, component reuse and testability. Reading: `docs/state-management.md`.
- **Decision & justification:** Existing items gain one when added; new items start at one. The minimum is one with separate removal. The student chose setQuantity with the new value so manual input and buttons can share it, with validation in the reducer and interface. They chose a callback via props for flexibility and easier testing.
- **Concepts explained:** Redux dispatch can be placed in the card or a parent; an optional callback may be absent.
- **TODO:** Restore the existing App test's Redux provider; connect cart display and remaining actions, add behavior tests, and decide persistence separately.
- **Skills used:** /review
