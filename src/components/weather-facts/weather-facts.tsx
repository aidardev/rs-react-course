import type { Units, Weather } from '../../types/weather';
import { getTemperatureSymbol, getWindSpeedUnit } from '../../utils/units';

import styles from './weather-facts.module.css';

interface WeatherFactsProps {
  weather: Weather;
  units: Units;
}

export function WeatherFacts({ weather, units }: WeatherFactsProps) {
  const feelsLike = Math.round(weather.feelsLike) + getTemperatureSymbol(units);
  const wind = `${Math.round(weather.windSpeed)} ${getWindSpeedUnit(units)}`;
  const humidity = Math.round(weather.humidity);

  return (
    <dl className={styles.facts}>
      <div className={styles.fact}>
        <dt className={styles.label}>Feels like</dt>
        <dd className={styles.value}>{feelsLike}</dd>
      </div>
      <div className={styles.fact}>
        <dt className={styles.label}>Wind</dt>
        <dd className={styles.value}>{wind}</dd>
      </div>
      <div className={styles.fact}>
        <dt className={styles.label}>Humidity</dt>
        <dd className={styles.value}>{humidity}%</dd>
      </div>
    </dl>
  );
}
