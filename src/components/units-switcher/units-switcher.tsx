import styles from './units-switcher.module.css';

export function UnitsSwitcher() {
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
          defaultChecked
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
        />
        <span className={styles.label}>°F</span>
      </label>
    </fieldset>
  );
}
