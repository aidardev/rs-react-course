import { useState, type SubmitEvent } from 'react';

import type { SearchParams, Units } from '../../types/weather';
import { Button } from '../button/button';
import { UnitsSwitcher } from '../units-switcher/units-switcher';

import styles from './search-form.module.css';

interface SearchFormProps {
  onSubmit: (data: SearchParams) => void;
}

export function SearchForm({ onSubmit }: SearchFormProps) {
  const [city, setCity] = useState('');
  const [unit, setUnit] = useState<Units>('metric');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (city.trim().length === 0) return;

    onSubmit({
      city: city.trim(),
      unit,
    });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="city">
        City
      </label>

      <input
        className={styles.input}
        id="city"
        name="city"
        type="search"
        placeholder="Search a city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        autoComplete="off"
        enterKeyHint="search"
        required
      />

      <UnitsSwitcher unit={unit} onChange={setUnit} />

      <Button variant="primary" type="submit" className={styles.searchButton}>
        Search
      </Button>
    </form>
  );
}
