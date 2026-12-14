import type { ChangeEvent } from 'react';

import type { Units } from '../../types/weather';

import styles from './units-switcher.module.css';

interface UnitsSwitcherProps {
  units: Units;
  onChange: (units: Units) => void;
}

export function UnitsSwitcher({ units, onChange }: UnitsSwitcherProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.currentTarget.value;
    if (value !== 'metric' && value !== 'imperial') return;

    onChange(value);
  }

  return (
    <fieldset className={styles.switcher}>
      <legend className="visually-hidden">Units</legend>

      <label className={styles.option}>
        <input
          className={styles.input}
          type="radio"
          name="units"
          value="metric"
          aria-label="Celsius"
          checked={units === 'metric'}
          onChange={handleChange}
        />
        <span className={styles.label}>°C</span>
      </label>

      <label className={styles.option}>
        <input
          className={styles.input}
          type="radio"
          name="units"
          value="imperial"
          aria-label="Fahrenheit"
          checked={units === 'imperial'}
          onChange={handleChange}
        />
        <span className={styles.label}>°F</span>
      </label>
    </fieldset>
  );
}
