import type { CurrentWeatherData } from '../../types/weather';
import { getTemperatureSymbol } from '../../utils/units';
import { Button } from '../button/button';
import { WeatherFacts } from '../weather-facts/weather-facts';

import styles from './current-weather.module.css';

interface WeatherSuccessProps {
  data: CurrentWeatherData;
  titleId: string;
}

export function WeatherSuccess({ data, titleId }: WeatherSuccessProps) {
  const { location, units, weather } = data;

  return (
    <>
      <h2 className={styles.place} id={titleId}>
        {location.name} <span className={styles.country}>{location.country}</span>
      </h2>
      <p className={styles.temp}>
        {Math.round(weather.temp)}
        <span className={styles.unit}>{getTemperatureSymbol(units)}</span>
      </p>
      <p className={styles.condition}>Partly cloudy</p>

      <WeatherFacts weather={weather} units={units} />

      <div className={styles.footer}>
        <Button variant="outline">Save location</Button>
        <p className={styles.updated}>
          Updated at <time dateTime="2026-12-09T14:20">14:20</time>
        </p>
      </div>
    </>
  );
}
