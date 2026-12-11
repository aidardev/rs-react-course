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
