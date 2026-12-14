import { useId } from 'react';

import type { CurrentWeatherData, CurrentWeatherState } from '../../types/weather';
import { WeatherEmpty } from './weather-empty';
import { WeatherError } from './weather-error';
import { WeatherLoading } from './weather-loading';
import { WeatherSuccess } from './weather-success';

import styles from './current-weather.module.css';

interface CurrentWeatherProps {
  state: CurrentWeatherState;
  onRetry: () => void;
  onSave: (data: CurrentWeatherData) => void;
}

export function CurrentWeather({ state, onRetry, onSave }: CurrentWeatherProps) {
  const titleId = useId();

  return (
    <section className={styles.weather} aria-labelledby={titleId}>
      {state.status === 'idle' && <WeatherEmpty titleId={titleId} />}
      {state.status === 'success' && (
        <WeatherSuccess data={state.data} titleId={titleId} onSave={onSave} />
      )}
      {state.status === 'loading' && <WeatherLoading city={state.city} titleId={titleId} />}
      {state.status === 'error' && (
        <WeatherError message={state.error} onRetry={onRetry} titleId={titleId} />
      )}
    </section>
  );
}
