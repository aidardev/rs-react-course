import type { CurrentWeatherData } from '../../types/weather';
import { Button } from '../button/button';
import { WeatherFacts } from '../weather-facts/weather-facts';

import styles from './current-weather.module.css';

interface CurrentWeatherProps {
  data: CurrentWeatherData;
}

export function CurrentWeather({ data }: CurrentWeatherProps) {
  const { location, units, weather } = data;

  const unitSymbol = units === 'metric' ? '°C' : '°F';

  return (
    <section className={styles.weather} aria-labelledby="weather-place">
      <h2 className={styles.place} id="weather-place">
        {location.name} <span className={styles.country}>{location.country}</span>
      </h2>
      <p className={styles.temp}>
        {Math.round(weather.temp)}
        <span className={styles.unit}>{unitSymbol}</span>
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
