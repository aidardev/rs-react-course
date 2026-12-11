import clsx from 'clsx';

import type { SavedLocation } from '../../types/weather';
import { Button } from '../button/button';

import styles from './location-item.module.css';

export function LocationItem({ name, units, weather, status, error }: SavedLocation) {
  const unitSymbol = units === 'metric' ? '°C' : '°F';
  const unitLabel = units === 'metric' ? 'Metric' : 'Imperial';

  const isIdle = status === 'idle';
  const isLoading = status === 'loading';
  const isSuccess = status === 'success';
  const isError = status === 'error';

  let temperature = '—';

  if (isLoading) {
    temperature = 'Updating';
  } else if (isSuccess && weather) {
    temperature = `${weather.temp}${unitSymbol}`;
  }

  return (
    <li className={styles.location}>
      <h3 className={styles.name}>{name}</h3>

      <p
        className={clsx(styles.temp, {
          [styles.tempLoading]: isLoading,
          [styles.tempEmpty]: isIdle || isError,
        })}
        role={isLoading ? 'status' : undefined}
      >
        {temperature}
      </p>

      <p className={styles.meta}>
        Light snow · {unitLabel} · <time dateTime="2026-12-09T14:02">14:02</time>
      </p>

      {isError && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.actions}>
        <Button variant="link" disabled={isLoading}>
          {isError ? 'Try again' : 'Refresh'}
          <span className="visually-hidden"> {name}</span>
        </Button>

        <Button variant="link">
          Remove<span className="visually-hidden"> {name}</span>
        </Button>
      </div>
    </li>
  );
}
