# Decision log — Character Catalog (Task 2)

## 2026-12-16 — Router library

- **Did:** Recorded the choice of React Router for the Character Catalog.
- **Options considered:** React Router and TanStack Router. Compared nested routes, URL parameters, data loading, learning cost, and compatibility with later state and query choices. Reading: `docs/router.md` and the TanStack Router link in `docs/TASK.md`.
- **Decision & justification:** The student chose React Router because they already have experience with it.
- **Concepts explained:** A router connects the URL to the visible UI, including the current list page and selected character.
- **TODO:** Add a shared layout and the remaining routes.

## 2026-12-16 — React Router mode

- **Did:** The student added `BrowserRouter` at the entry point and an index route that renders `HomePage`.
- **Options considered:** Declarative, Data, and Framework modes. The student consulted the React Router documentation and considered how much routing machinery they wanted and where they might handle fetching.
- **Decision & justification:** The student chose Declarative Mode because it feels the clearest to them. They are considering RTK Query for future data fetching because they have some experience with it.
- **Concepts explained:** Declarative mode lets the app describe the relationship between URL paths and UI using JSX routes.
- **TODO:** Apply the URL schema recorded below when implementing pagination, search, and character details.

## 2026-12-16 — Character API

- **Did:** Identified the endpoints for a paginated character list, name filtering, and a single character.
- **Options considered:** The task suggests Rick and Morty API and allows other key-free paginated APIs. Reading: `docs/TASK.md` and the Rick and Morty API documentation.
- **Decision & justification:** The student chose Rick and Morty API. Their reason has yet to be recorded.
- **Concepts explained:** The list returns both characters and pagination metadata. The detail endpoint takes a character ID.
- **TODO:** Record the student's reason and decide how the app URL maps to API requests.

## 2026-12-16 — Catalog URL schema

- **Did:** Recorded the URL format for pagination, search, and character details.
- **Options considered:** `/character/1?page=2&search=rick` and `/page/2/character/1?search=rick`. Compared what happens to the URL on closing details, changing search, opening a shared link, and using browser history. Reading: URL values and Hooks in `docs/router.md`.
- **Decision & justification:** The student chose `/character/1?page=2&search=rick`. «ID идентифицирует конкретный ресурс, а поиск и пагинация определяют параметры отображения списка, поэтому логичнее хранить их в query parameters».
- **Concepts explained:** The URL can restore both the list and the selected character when opened directly.
- **TODO:** Sketch the parent route that keeps the list visible when the detail route is active.

## 2026-12-16 — Catalog and detail paths

- **Did:** The student added `/` and its child route `character/:id`, plus About and catch-all routes under a shared layout.
- **Options considered:** A catalog at `/` with a child detail path, or a catalog and details grouped under `/characters`. Compared what appears at `/` and what each URL communicates. Reading: Navigation and Outlet in `docs/router.md`.
- **Decision & justification:** The student chose to keep the catalog at `/` and details at `/character/:id`. Their reason for choosing the root path has yet to be recorded.
- **Concepts explained:** A detail route can be nested under the catalog in the route tree while the catalog is at `/`.
- **TODO:** Wire pagination and search into the URL. Record the student's reasons for choosing `/` and placing the detail outlet in `HomePage`.
- **Skills used:** /routing-review

## 2026-12-16 — Static screens first

- **Did:** The student updated the starter smoke test to use `MemoryRouter` and committed the routing structure (`c6fc1e8`). The smoke test passed.
- **Options considered:** Build the static screens first or build features one at a time with their data and navigation logic. Reading: Features 2–7 in `docs/TASK.md`.
- **Decision & justification:** The student chose to build the static screens and split them into components first because that makes it easier for them to add the logic gradually afterward.
- **Concepts explained:** Components can render sample data through props and receive API data through the same props later.
- **TODO:** Connect the static screens to URL state and API data after updating the smoke test for the new heading.

## 2026-12-17 — Static catalog and pages

- **Did:** The student added base styles, a shared header, the catalog and character detail panel, and static About and 404 pages. The detail route renders through the `Outlet` in `Catalog`. Type checking, build, lint, and formatting passed.
- **Options considered:** Keep the grid in the page or move it into a separate component that renders the cards. Reading: list and master-detail requirements in `docs/TASK.md`.
- **Decision & justification:** The student chose a separate component for the grid to keep the page code easy to read.
- **Concepts explained:** Vite and TypeScript resolve imports separately. The student added the `@/*` mapping to TypeScript, and type checking passed.
- **TODO:** Update the smoke test, which still expects the old heading. Then connect the catalog to URL state and API data.
- **Skills used:** /debug-coach

## 2026-12-18 — URL defaults and character API

- **Did:** The student added `?page=1` with history replacement when `page` is missing. They added a `fetchJson` wrapper and tests, defined the character and list response types, and made the list request read `page` from the URL.
- **Options considered:** Replace the current history entry or push another entry when adding the default page. Keep the API base URL in the character service or move it to separate configuration. Reading: pagination and FAQ in `docs/TASK.md` and URL values in `docs/router.md`.
- **Decision & justification:** The implementation uses `replace` and keeps the base URL next to `fetchCharacters`. The student's reasons for these two choices have yet to be recorded.
- **Concepts explained:** `StrictMode` can rerun an effect on initial mount in development. Adding a missing query parameter can separately rerun an effect that depends on the URL. `URLSearchParams` can include optional API filters when present.
- **TODO:** Add pagination controls and URL-driven search and status filters.
- **Skills used:** /debug-coach

## 2026-12-18 — Catalog data and errors

- **Did:** The student wired API results into cards and the results announcement, added loading and error states, and added request cancellation in effect cleanup. Cards use the character ID in their detail links. Type checking passed. Vitest reported seven passing tests and one failing smoke test because its heading query matches both the catalog title and the loading message.
- **Options considered:** Separate state fields or a discriminated union. Individual card props or one typed character prop. Show the caught error message, use common display text, or map error kinds to separate messages. Reading: list and master-detail requirements in `docs/TASK.md`.
- **Decision & justification:** The student used a discriminated union for request state and a single `character` prop typed with `Pick`. For errors, they chose to keep displaying the caught message to keep this step simple.
- **Concepts explained:** Read successful response data after narrowing the state by status. Keep the search visible while its result count is unavailable. Derive the visible page from the URL and abort obsolete requests.
- **TODO:** Update the smoke test to target the catalog heading and preserve query parameters in character links.

## 2026-12-18 — Data loading hook and retry

- **Did:** Identified why copying `URLSearchParams` in the Retry handler leaves the effect's dependencies unchanged. The student split URL handling into `useCatalog` and data loading into `useCharacters`. Retry is still in progress.
- **Options considered:** A loading hook that receives query values or a catalog hook that also reads and updates the URL. For retry, trigger the existing effect through local state or start the request from the button handler. Reading: Hooks in `docs/TASK.md` and `useSearchParams` in `docs/router.md`.
- **Decision & justification:** The student chose a loading hook that receives `page`, `search`, `status`, and other request parameters so it does not depend on the router. `Catalog` will own URL rules, including preserving the search and resetting to page 1 when status changes. The student can extract those rules into `useCatalog` later if they grow. For retry, the student chose to call the shared loading function directly because the attempt count has no other use.
- **Concepts explained:** Retry repeats the current request while keeping the URL unchanged. A fresh `URLSearchParams` passed to the setter can serialize to the same query string.
- **TODO:** Finish wiring retry through the two hooks, resolve the effect dependency warning, and verify the error → retry → success flow.
- **Skills used:** /hooks-review

## 2026-12-18 — Retry deferred

- **Did:** The student returned to loading characters from a page-dependent effect with request cancellation.
- **Options considered:** Finish Retry now or return to it after the required features. Reading: list, pagination, and testing requirements in `docs/TASK.md`.
- **Decision & justification:** Deferred by student — retry is useful but optional in this task. The student chose to finish the required features first and revisit retry at the end.
- **Concepts explained:** Request cleanup and the Retry button are separate concerns. The effect can cancel outdated requests while the manual retry action is deferred.
- **TODO:** Hide the inactive Retry button, complete URL-synced pagination, and revisit retry after the required features.

## 2026-12-18 — Character details route

- **Did:** The student added `DetailsPage` and a single-character API request. The route passes the result into `Details`, and catalog links preserve the current query string. Type checking, lint, formatting, and all eight existing unit tests passed.
- **Options considered:** Let `Details` read route params and fetch, or put those responsibilities in a route component and pass the character as a prop. Reading: master-detail in `docs/TASK.md` and `useParams` in `docs/router.md`.
- **Decision & justification:** The student kept `Details` focused on rendering by moving route params and fetching into `DetailsPage`.
- **Concepts explained:** Aborting fetch rejects its promise. The details route needs to distinguish a canceled request from a load failure and check that the displayed result matches the current ID.
- **TODO:** Handle rejection and invalid IDs, show errors, wire close navigation that preserves the query string, and finish the mobile panel behavior.
- **Skills used:** /routing-review, /debug-coach

## 2026-12-19 — Details states and close navigation

- **Did:** Added loading, success, and error states for character details. The service rejects invalid numeric IDs, and canceled requests do not update the panel. Closing details returns to the catalog with its query string preserved. Type checking, build, lint, formatting, and all eight existing unit tests passed.
- **Options considered:** Push or replace the history entry when closing details. Use a nullable character or separate loading, success, and error states. Reading: master-detail in `docs/TASK.md` and navigation in `docs/router.md`.
- **Decision & justification:** The student kept the existing push behavior and used a discriminated union for the three display states. Retry is outside this details step.
- **Concepts explained:** Keep the raw route ID with the completed result or error so the panel can show loading when the address changes. Compare raw IDs to avoid treating a malformed ID as a pending request forever.
- **TODO:** Add tests for the detail route and revisit the mobile top-layer panel separately.

## 2026-12-19 — Details hooks refactor

- **Did:** The student moved route parameters and close navigation into `useDetails`, and moved fetching, cancellation, and visible request state into `useCharacter`. `DetailsPage` now connects the hook to the panel. Type checking, build, lint, formatting, and all eight existing unit tests passed.
- **Options considered:** Keep the logic in `DetailsPage` or extract separate routing and loading hooks, as with the catalog. Reading: Hooks in `docs/TASK.md`.
- **Decision & justification:** The student extracted the two hooks. This follows the earlier decision to keep data loading independent of the router.
- **Concepts explained:** Compare the current ID with the completed result's ID before showing it, and cancel the previous request when the ID changes.
- **TODO:** Add coverage for the detail route, then implement the mobile top-layer panel separately.
- **Skills used:** /hooks-review

## 2026-12-20 — URL-driven character search

- **Did:** The student connected the search input to the catalog hook. After a 300 ms pause, a changed query updates the URL and resets `page` to 1. Clearing the input removes `search`. The list request reads the URL and sends a nonempty search as `name`. Build, formatting, and all eight existing unit tests passed.
- **Options considered:** Apply search after a pause alone or also submit immediately through Enter and a button. Use a standalone debounce utility or place the delay in the effect that updates the URL. Reading: search and pagination in `docs/TASK.md` and `useSearchParams` in `docs/router.md`.
- **Decision & justification:** The student chose live search without form submission because the debounced update already applies the search. The delay is implemented in the URL update effect with cleanup.
- **Concepts explained:** The input shows the draft immediately. The URL holds the applied query and drives the API request. Canceling a pending update prevents it from applying an intermediate value.
- **TODO:** Verify search with browser history and cover it in the planned tests. Pagination controls are pending.

## 2026-12-20 — Status filter deferred

- **Did:** Reviewed the remaining task requirements after committing search by name.
- **Options considered:** Add the status filter now or prioritize the required pagination, tests, and deployment. Reading: Features 3, 5, 8, and 9 in `docs/TASK.md`.
- **Decision & justification:** Deferred by student — status filtering is optional. The student chose to finish the task requirements first and revisit the filter afterward.
- **Concepts explained:** The required search is reflected in the URL and filters the list. The status dropdown is an optional extension.
- **TODO:** Revisit the status filter after the required features. The inactive dropdown is hidden.

## 2026-12-20 — URL-synced pagination

- **Did:** The student added Previous and Next links and numbered links with ellipses. The controls appear after a successful list request and keep the current query parameters while changing `page`. Type checking, build, lint, formatting, and all eight existing unit tests passed. A local check of the pagination helper covered 5,050 valid page and total combinations.
- **Options considered:** Previous and Next only or add page numbers for direct navigation. Reading: Feature 3 in `docs/TASK.md` and URL values in `docs/router.md`.
- **Decision & justification:** The student implemented numbered links alongside Previous and Next. The implementation lets users jump directly to displayed pages.
- **Concepts explained:** Page links change the URL, which drives the list request. A stale input draft can overwrite a query restored by browser history.
- **TODO:** Verify browser history with search and pagination, and handle malformed page values. Pagination tests were added on December 21.
- **Skills used:** /routing-review

## 2026-12-21 — Vitest and RTL coverage

- **Did:** The student added tests for pagination logic and links, catalog loading and filtering, detail states, and route behavior, then mocked the character service in the original app smoke test. Vitest still passed all 32 tests and reported 83.68% statements, 76.47% branches, 92.85% functions, and 87.02% lines, above all configured thresholds.
- **Options considered:** Mock `fetch` to exercise request construction, or mock the service functions to focus on routing and UI. Reading: Vitest and React Testing Library in `docs/README.md`.
- **Decision & justification:** The student used service mocks for the catalog and routing integration tests. The existing API client tests mock `fetch`.
- **Concepts explained:** User-visible assertions verify that navigation changes the rendered results. Service mocks keep integration tests independent of the live API.
- **TODO:** Continue with Playwright scenarios. The app smoke test now waits for the mocked character, and Vitest no longer reports the `act(...)` warning.
- **Skills used:** /review

## 2026-12-21 — Playwright structure

- **Did:** The student updated the starter spec to look for the current catalog heading. The Chromium smoke test passed against the built app served by Vite preview.
- **Options considered:** Put locators and actions inline in each spec or share them through page objects. Reading: the Playwright guide in `docs/README.md` and Feature 9 in `docs/TASK.md`.
- **Decision & justification:** The student chose Page Object Model to centralize locators and reuse actions between tests.
- **Concepts explained:** Page objects can share interactions while specs assert the user-visible results of each journey.
- **TODO:** See the December 22 entry for the completed scenarios and remaining search assertion.

## 2026-12-22 — Playwright catalog and routing scenarios

- **Did:** The student replaced the starter smoke spec with four scenarios covering pagination, search with a reset to page 1, opening and closing character details, and returning from the 404 page. The search mock now returns different characters for filtered and unfiltered page 1 requests. All four scenarios passed in headless Chromium against the Vite production build. All 32 Vitest tests passed, with 83.91% statement coverage. Build, lint, and formatting passed.
- **Options considered:** Use the live API or intercept API requests in Playwright. Reading: Feature 9 in `docs/TASK.md` and the Playwright guide in `docs/README.md`.
- **Decision & justification:** The student used Playwright network mocks and reused the existing character fixtures so each scenario has controlled test data. The specs use the previously chosen Page Object Model for the catalog.
- **Concepts explained:** If filtered and unfiltered API requests produce identical fixtures, the search scenario can pass even when the request omits the search term.
- **TODO:** Re-run the suite after catalog changes.
- **Skills used:** /e2e-review

## 2026-12-22 — Vercel deployment configuration

- **Did:** The student deployed the app to Vercel with an SPA rewrite to `/index.html` and linked the deployment in PR #2. Direct requests to the catalog, a detail route, About, and an unknown route returned the SPA entry point. The deployed JavaScript and CSS matched the local build.
- **Options considered:** The deployment section in `docs/TASK.md` lists Vercel, Netlify, and GitHub Pages as examples. The chosen rewrite was checked against the Vercel guide for Vite SPAs.
- **Decision & justification:** The student chose Vercel because they already know it and can configure the SPA fallback for `BrowserRouter` there.
- **Concepts explained:** The host serves the SPA entry point on a direct visit or refresh so the client router can resolve the nested route.
- **TODO:** Verify the deployment again after the catalog fixes are pushed.

## 2026-12-22 — Empty character search results

- **Did:** The student introduced `HttpError` with a status property. The list service converts a 404 on the first page of a filtered search into an empty result. The catalog displays `No characters found.` and hides pagination. The student added service and component tests for this case.
- **Options considered:** Keep `HttpError` in the API client or export it from a separate service module. Handle HTTP status in the service or expose it to the UI. Reading: search and test requirements in `docs/TASK.md`.
- **Decision & justification:** The student placed `HttpError` in `src/services/http-error.ts` and limited the empty-result conversion to searched page 1. Other errors still propagate through the normal error path.
- **Concepts explained:** The API client reports the HTTP status. The list endpoint interprets that status in the context of a character search.
- **TODO:** Malformed page values remain a separate routing issue.

## 2026-12-22 — Search navigation and catalog markup

- **Did:** The student made the search input fall back to the URL when navigation changes the React Router location key. Character cards are now rendered as list items. Build, lint, formatting, and all 34 Vitest tests passed, with 87.74% statement coverage.
- **Options considered:** Keep the input draft across navigation or clear it to show the query restored from the URL. Reading: URL values and `useSearchParams` in `docs/router.md`.
- **Decision & justification:** The student clears the draft when the location changes so committed searches stay tied to the address. Cards use `<li>` wrappers for the catalog's `<ul>`.
- **Concepts explained:** The draft is for text still being entered. After navigation the URL provides the applied search value.
- **TODO:** Verify the combined pagination, search, and browser Back scenario separately.
