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
