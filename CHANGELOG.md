# Decision log — Weather Dashboard (Task 1)

## 2026-12-09 — Start with the static dashboard

- **Did:** Added global styles and typography, the dashboard header and page layout, and the static search form with a units switcher and button.
- **Options considered:** Assemble the static screen first or add behavior as each part of the UI is built. Discussed using the existing mockup to identify component boundaries and the UI states each part will need.
- **Decision & justification:** The student chose to build the static React interface before adding state and behavior because that order felt easier, more comfortable, and more engaging to them.
- **Concepts explained:** Component boundaries on the static screen and grouping related markup and styles in a commit.
- **TODO:** Finish the static weather result and saved-locations list, then discuss the decisions for interactive behavior.

## 2026-12-09 — Store temperatures in the requested units

- **Did:** Renamed the saved weather temperature field to `temp` in the location item and its demo data.
- **Options considered:** Store a Celsius value in `tempC` and convert it for display, or store the API value in `temp` alongside the location's `units`. Checked the Open-Meteo documentation for `temperature_unit` and discussed the course clarification about changing fields.
- **Decision & justification:** The student chose `temp` because Open-Meteo returns the temperature in the requested unit, so the stored value can be in Celsius or Fahrenheit.
- **Concepts explained:** The request determines the unit of the returned temperature, and the location's saved `units` tells the UI how to label it.
- **TODO:** Align the imperial demo value with this decision and render the location item for each status.

## 2026-12-10 — Complete the static dashboard

- **Did:** Added the current weather card and saved-locations list. The list uses shared weather types and demo data for idle, loading, success, and error. The imperial example now shows `64°F`.
- **Options considered:** Format timestamps and map weather codes while building the static screen, or use fixed text and add formatting with the API integration.
- **Decision & justification:** The student kept `Light snow` and `14:02` as fixed text to keep this step focused on the static layout. Weather descriptions and timestamps will come from API data and be formatted when that data is connected.
- **Concepts explained:** Demo data can show different UI states before requests are implemented.
- **TODO:** Connect live weather data and replace the fixed descriptions and timestamps.

## 2026-12-10 — Control the search input in the form

- **Did:** Added local state for the city and selected units in `SearchForm`. The form passes the trimmed city and selected unit to `App` through `onSubmit`.
- **Options considered:** Keep draft form values in `SearchForm` or lift them to `App`. Considered whether the parent needs the city while the user is typing or only when the form is submitted.
- **Decision & justification:** The student kept the draft input in the form and sends the submitted values to the parent so the parent can own the search logic.
- **Concepts explained:** Controlled text and radio inputs, native submission through the submit button or Enter, and narrowing a DOM string to `Units` before calling a typed callback.
- **TODO:** Connect the search request in `App` and replace the temporary console log.

## 2026-12-11 — Fetch current weather from Open-Meteo

- **Did:** The student implemented the Open-Meteo requests and connected the search form to `CurrentWeather`. Successful results show the city, country when available, and temperature. The hook tracks `idle`, `loading`, `success`, and `error`.
- **Options considered:** Keep request logic in `App` or extract a hook. Cancel superseded searches or ignore their responses. Keep related result fields separate or store them together. Reuse API response shapes or map them to application types where needed.
- **Decision & justification:**
  - Split geocoding from weather lookup so `fetchWeather` can be reused for saved locations that already have coordinates. Share HTTP status handling and JSON parsing in `fetchJson` to avoid duplication. Return `null` when no city matches because that is an expected search outcome.
  - Map the weather response to the application's `Weather` type and reuse the location shape because the API fields already meet the application's needs. Request temperature and wind speed in the selected units.
  - Put search logic in `useCurrentWeather` so `App` can focus on coordinating components. Store location, weather, and units together so they stay in sync. Clear the previous result and error when a new search starts.
  - Use `AbortController` with one signal for both requests and abort in effect cleanup to cancel superseded searches.
- **Concepts explained:** Sharing an abort signal across sequential requests and keeping the selected units with the result they apply to.
- **TODO:** Align saved-location demo data with the expanded weather type. Show loading and errors in the UI and replace the remaining weather placeholders with API data. Saved-list state management, per-item refresh cleanup, persistence, Error Boundary design, and testing strategy remain open and were outside this step. Future UX improvement: show at most five debounced city suggestions with city, region, and country, cancel stale suggestion requests, and let the user choose a match. The current search takes the first geocoding result, which can select a different city when names overlap.

## 2026-12-12 — Display current weather request states

- **Did:** Added `WeatherEmpty`, `WeatherLoading`, `WeatherError`, and `WeatherSuccess`. Added a loading skeleton, shared section styling, and unit display helpers used by the current weather card and saved locations.
- **Options considered:** Keep state markup together in `CurrentWeather` or split it by status. Keep `data`, `status`, and `error` in separate state variables or represent the request with a discriminated union.
- **Decision & justification:** The student split the views to keep `CurrentWeather` focused on choosing what to display. They used `CurrentWeatherState` to prevent invalid combinations and avoid extra null checks. They put `city` in the loading state so the view can show the submitted city without receiving `searchParams`. The views share a section and use `useId` to associate it with their headings. Shared unit helpers keep labels consistent across views.
- **Concepts explained:** The status in a discriminated union determines which fields the view can read. A shared heading ID labels the section as its content changes.
- **Skills used:** /review
- **TODO:** Align saved-location demo data with `Weather`, review the skip link removal, and finish retry and user-facing error messages. Connect the real weather facts, condition description, and update time.

## 2026-12-12 — Retry the last weather search

- **Did:** Connected `Try again` to `App` and removed the temporary console log. The handler checks that a search has been submitted before resubmitting its parameters.
- **Options considered:** Resubmit the last parameters from `App` or return a retry function from `useCurrentWeather` that increments an attempt counter. Compared where retry should live and how each option would trigger the existing effect.
- **Decision & justification:** The student chose to resubmit a copy of the last search parameters from `App`. This repeats the same city and units through the existing effect and its cleanup.
- **Concepts explained:** A new object triggers the effect even when its fields match the previous search. A null check narrows `SearchParams | null` before copying it.
- **TODO:** Improve network error messages and connect the real weather facts, condition description, and update time.

## 2026-12-12 — Show live weather facts

- **Did:** Replaced the placeholder feels-like temperature, wind speed, and humidity with values from the current weather response. Added a shared wind-speed unit label helper.
- **Options considered:** Pass numeric data and units to `WeatherFacts` or format the values in `WeatherSuccess` and pass strings.
- **Decision & justification:** The student passed `weather` and `units` to `WeatherFacts`. The facts view formats its own values using the units stored with that result, so editing the form does not change the labels on an existing result.
- **Concepts explained:** Open-Meteo returns temperature and wind speed in the requested units. The view rounds the values and adds labels.
- **TODO:** Display the weather condition from its code and format the update time.

## 2026-12-12 — Show the weather condition and update time

- **Did:** Replaced the fixed condition and update time in `WeatherSuccess` with data from the weather result.
- **Options considered:** Keep display formatting in the card or move it into utilities.
- **Decision & justification:** The student used the documented Open-Meteo WMO descriptions and provided a fallback for unknown codes. They put timestamp formatting in `utils/date.ts` and used `Intl.DateTimeFormat` to display a 24-hour time.
- **Concepts explained:** The visible time uses the browser's time zone, while the `<time>` element keeps an ISO timestamp in `dateTime`.
- **TODO:** Apply the same description and time formatting to saved locations when they use live data.

## 2026-12-12 — Review the current weather flow

- **Did:** Completed a four-question self-check on timestamp display, retry, request-state types, and request cancellation.
- **Concepts explained:** Local display time versus the UTC timestamp, React's state comparison and rendering, discriminated unions, and how effect cleanup and a captured abort signal protect the latest search.
- **Skills used:** /quiz-me
- **TODO:** Revisit the distinction between aborting a fetch and preventing its result or error from updating React state.

## 2026-12-12 — Choose a reducer for saved locations

- **Did:** Chose how to manage the saved-locations list and its per-item updates.
- **Options considered:** Use `useState` with functional updates or `useReducer` with dispatched actions. Compared how each approach would express adding, removing, and refreshing locations and allow the update logic to be tested independently.
- **Decision & justification:** The student chose `useReducer` because it keeps pure update logic in one place and makes changes predictable and easy to read through dispatched actions.
- **Concepts explained:** A reducer calculates the next list from the previous list and an action. UI events dispatch actions, while requests run outside the reducer.
- **TODO:** Connect `Save location` to the reducer, then add removal, per-location refresh, and persistence.

## 2026-12-14 — Add and remove saved locations

- **Did:** The student connected `Save location` and `Remove` to a separate, typed reducer and replaced the demo list with real state. Saved rows now show the condition and timestamp from their last successful weather result. `fetchLocation` now copies the fields used by the app from the geocoding response.
- **Options considered:** Keep collection updates in `useState` or a reducer, build a saved record in the weather card or in `App`, and replace or retain the last successful weather while refreshing.
- **Decision & justification:**
  - Use a pure reducer with a discriminated action union so collection changes are centralized and can be tested independently. Keep the conversion from `CurrentWeatherData` to `SavedLocation` in `App` so the weather card stays independent of the saved-record shape.
  - Give each saved record a UUID for list operations and keep the API's `locationId` for geographical identity. Reject duplicates by `locationId` and `units`, returning the same array. This handles cities with the same name and allows a city to be saved in both unit systems.
  - Require `weather` and exclude `idle` from saved-location statuses because a location can only be saved after a successful search. Keep that last successful weather visible during loading and after an error. Show refresh progress on the button and report an error alongside the cached weather.
  - Explicitly map the geocoding response because a TypeScript return annotation does not remove extra properties at runtime.
- **Concepts explained:** Record identity versus geographical identity, immutable collection updates, and the distinction between request status and the last successful result.
- **TODO:** Wire `Refresh`, handle per-location request cleanup, and persist the list with `useLocalStorage`.

## 2026-12-14 — Refresh saved weather independently

- **Did:** Connected `Refresh` and `Try again` to `refreshStart`, `refreshSuccess`, and `refreshError`. The reducer updates the saved record by UUID, clears its previous error at the start, and retains its last successful weather during loading or after a failure.
- **Options considered:** Run one effect per saved row or manage all refresh requests in a shared list hook. Compared how each approach would handle concurrent refreshes and removal of a row during a request.
- **Decision & justification:** The student put the effect in `LocationItem` because each saved record has its own request lifecycle. It reuses `fetchWeather` with the saved coordinates and units, and aborts on cleanup. The student found that changing callback references restarted in-flight requests when several rows were refreshing, then stabilized the success and error handlers with `useCallback`. The callbacks dispatch the result to the reducer in `App`.
- **Concepts explained:** Effect dependencies and callback identity, cleanup when a keyed row unmounts, and how network failures and HTTP errors reach the async handler. An `instanceof Error` check narrows the caught value before reading its message.
- **TODO:** Persist the list with `useLocalStorage` and add automated coverage for parallel refreshes and removing a row during a request.

## 2026-12-14 — Persist saved locations across reloads

- **Did:** Added generic `readStorage` and `useLocalStorage`. `App` restores the list in the lazy reducer initializer, and the hook writes changes in an effect. Storage access failures and invalid JSON syntax fall back safely.
- **Options considered:** A reusable hook for storage reads and writes, with `useReducer` in `App`, or a hook that owns both storage synchronization and the reducer. See the Custom Hooks section in `docs/hooks.md`.
- **Decision & justification:** The student kept `useReducer` as the single source of truth and kept the storage functions independent of the saved-location model. The initializer resets restored rows to `success` and clears their errors because requests from the previous session are no longer running. It preserves the last successful weather and `fetchedAt`.
- **Concepts explained:** Valid JSON syntax does not guarantee that the parsed data matches `SavedLocation[]`. The generic type only describes what the caller expects.
- **TODO:** Validate the restored array and its entries at runtime so incompatible stored data does not prevent the app from opening.

## 2026-12-14 — Add an application error boundary

- **Did:** Added a class-based `ErrorBoundary` around `App`, a fallback with a reload button, and a `Test error` button in `Header`. Verified that the trigger switches to the fallback and logs the error with its component stack.
- **Options considered:** Reviewed where a boundary can sit and whether recovery should reload the page or reset only the affected subtree.
- **Decision & justification:** The student placed the boundary around `App` to cover render errors throughout the application. They chose a page reload for recovery because saved locations can be restored from `localStorage`. The test button changes local state so that the error is raised during render.
- **Concepts explained:** `getDerivedStateFromError` switches the UI to the fallback, while `componentDidCatch` logs the error. An exception thrown from the click handler itself would bypass the boundary.
- **TODO:** Add automated fallback coverage. Validate stored location data so the same invalid payload does not trigger the fallback again after reload.

## 2026-12-15 — Test the weather dashboard

- **Did:** Added colocated Vitest and React Testing Library tests for the reducer, utilities, API layer, hooks, and components. Updated the accessible names of the saved-location buttons and scoped the Vitest lint configuration to test files.
- **Options considered:** Reviewed the implemented strategy of exercising user interactions through role-based queries and `userEvent`, with mocked network calls for request success, failure, and cancellation.
- **Decision & justification:** The student kept tests beside the code they cover and used typed mocks to isolate the network. UI tests exercise what users can see and do through accessible roles and names.
- **Concepts explained:** A coverage report can omit files that tests never import. Explicitly including the `src` tree also counts untested source files while retaining the configured exclusions.
- **Verified:** All 129 tests passed. The default report showed 90.32% statements, 95.29% branches, 83.63% functions, and 91.54% lines. The report with an explicit source include also met the configured thresholds at 86.41%, 93.10%, 77.96%, and 87.24%, respectively.
- **TODO:** Deploy the app and add the live link to the pull request targeting `functional-components`.
