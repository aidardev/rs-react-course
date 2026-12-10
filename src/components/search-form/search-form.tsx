import { Button } from '../button/button';
import { UnitsSwitcher } from '../units-switcher/units-switcher';

import styles from './search-form.module.css';

export function SearchForm() {
  return (
    <form className={styles.form}>
      <label className="visually-hidden" htmlFor="city">
        City
      </label>

      <input
        className={styles.input}
        id="city"
        name="city"
        type="search"
        placeholder="Search a city"
        defaultValue="Lisbon"
        autoComplete="off"
        enterKeyHint="search"
        required
      />

      <UnitsSwitcher />

      <Button variant="primary" type="submit" className={styles.searchButton}>
        Search
      </Button>
    </form>
  );
}
