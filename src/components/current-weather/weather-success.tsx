import type { CurrentWeatherData } from '../../types/weather';
import { formatTime } from '../../utils/date';
import { getTemperatureSymbol } from '../../utils/units';
import { getWeatherDescription } from '../../utils/weather';
import { Button } from '../button/button';
import { WeatherFacts } from '../weather-facts/weather-facts';

import styles from './current-weather.module.css';

interface WeatherSuccessProps {
  data: CurrentWeatherData;
  titleId: string;
  onSave: (data: CurrentWeatherData) => void;
}

export function WeatherSuccess({ data, titleId, onSave }: WeatherSuccessProps) {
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
      <p className={styles.condition}>{getWeatherDescription(weather.code)}</p>

      <WeatherFacts weather={weather} units={units} />

      <div className={styles.footer}>
        <Button variant="outline" onClick={() => onSave(data)}>
          Save location
        </Button>
        <p className={styles.updated}>
          Updated at{' '}
          <time dateTime={new Date(weather.fetchedAt).toISOString()}>
            {formatTime(weather.fetchedAt)}
          </time>
        </p>
      </div>
    </>
  );
}
