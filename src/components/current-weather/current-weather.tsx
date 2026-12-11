import { Button } from '../button/button';
import { WeatherFacts } from '../weather-facts/weather-facts';

import styles from './current-weather.module.css';

export function CurrentWeather() {
  return (
    <section className={styles.weather} aria-labelledby="weather-place">
      <h2 className={styles.place} id="weather-place">
        Lisbon <span className={styles.country}>Portugal</span>
      </h2>
      <p className={styles.temp}>
        18<span className={styles.unit}>°C</span>
      </p>
      <p className={styles.condition}>Partly cloudy</p>

      <WeatherFacts />

      <div className={styles.footer}>
        <Button variant="outline">Save location</Button>
        <p className={styles.updated}>
          Updated at <time dateTime="2026-12-09T14:20">14:20</time>
        </p>
      </div>
    </section>
  );
}
