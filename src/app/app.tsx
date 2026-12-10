import { CurrentWeather } from '../components/current-weather/current-weather';
import { Header } from '../components/header/header';
import { SavedLocations } from '../components/saved-locations/saved-locations';
import { SearchForm } from '../components/search-form/search-form';

import styles from './app.module.css';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <>
      <Header />
      <main className={styles.layout} id="main" tabIndex={-1}>
        <div className={styles.layoutMain}>
          <SearchForm />
          <CurrentWeather />
        </div>
        <SavedLocations />
      </main>
    </>
  );
}
