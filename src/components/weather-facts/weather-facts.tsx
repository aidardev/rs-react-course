import styles from './weather-facts.module.css';

export function WeatherFacts() {
  return (
    <dl className={styles.facts}>
      <div className={styles.fact}>
        <dt className={styles.label}>Feels like</dt>
        <dd className={styles.value}>16°C</dd>
      </div>
      <div className={styles.fact}>
        <dt className={styles.label}>Wind</dt>
        <dd className={styles.value}>14 km/h</dd>
      </div>
      <div className={styles.fact}>
        <dt className={styles.label}>Humidity</dt>
        <dd className={styles.value}>72%</dd>
      </div>
    </dl>
  );
}
