import type { ChangeEvent } from 'react';

import type { Units } from '../../types/weather';

import styles from './units-switcher.module.css';

interface UnitsSwitcherProps {
  unit: Units;
  onChange: (unit: Units) => void;
}

export function UnitsSwitcher({ unit, onChange }: UnitsSwitcherProps) {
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
          checked={unit === 'metric'}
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
          checked={unit === 'imperial'}
          onChange={handleChange}
        />
        <span className={styles.label}>°F</span>
      </label>
    </fieldset>
  );
}
