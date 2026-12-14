import clsx from 'clsx';
import { useEffect } from 'react';

import { fetchWeather } from '../../api/weather';
import type { SavedLocation, Weather } from '../../types/weather';
import { formatTime } from '../../utils/date';
import { getTemperatureSymbol, getUnitLabel } from '../../utils/units';
import { getWeatherDescription } from '../../utils/weather';
import { Button } from '../button/button';

import styles from './location-item.module.css';

interface LocationItemProps {
  location: SavedLocation;
  onRemove: (id: string) => void;
  onRefreshStart: (id: string) => void;
  onRefreshSuccess: (id: string, weather: Weather) => void;
  onRefreshError: (id: string, error: string) => void;
}

export function LocationItem({
  location,
  onRemove,
  onRefreshStart,
  onRefreshSuccess,
  onRefreshError,
}: LocationItemProps) {
  const { id, name, status, units, weather, error, latitude, longitude } = location;

  const isLoading = status === 'loading';
  const isError = status === 'error';

  const temperature = `${Math.round(weather.temp)}${getTemperatureSymbol(units)}`;

  useEffect(() => {
    if (status !== 'loading') return;

    const controller = new AbortController();
    const { signal } = controller;

    async function loadWeather() {
      try {
        const updatedWeather = await fetchWeather(
          {
            latitude: latitude,
            longitude: longitude,
            units,
          },
          signal,
        );

        if (signal.aborted) return;

        onRefreshSuccess(id, updatedWeather);
      } catch (err) {
        if (signal.aborted) return;

        onRefreshError(id, err instanceof Error ? err.message : 'Failed to load weather');
      }
    }

    loadWeather();

    return () => {
      controller.abort();
    };
  }, [status, units, latitude, longitude, id, onRefreshSuccess, onRefreshError]);

  const refreshLabel = isLoading ? 'Updating...' : isError ? 'Try again' : 'Refresh';

  return (
    <li className={styles.location}>
      <h3 className={styles.name}>{name}</h3>

      <p className={clsx(styles.temp)}>{temperature}</p>

      <p className={styles.meta}>
        {getWeatherDescription(weather.code)} · {getUnitLabel(units)} ·{' '}
        <time dateTime={new Date(weather.fetchedAt).toISOString()}>
          {formatTime(weather.fetchedAt)}
        </time>
      </p>

      {isError && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <span className="visually-hidden" aria-live="polite">
        {isLoading ? `Updating weather for ${name}` : ''}
      </span>

      <div className={styles.actions}>
        <Button
          variant="link"
          className={clsx({ [styles.refreshLoading]: isLoading })}
          disabled={isLoading}
          onClick={() => onRefreshStart(id)}
          aria-label={`${refreshLabel} ${name}`}
        >
          {refreshLabel}
        </Button>

        <Button variant="link" onClick={() => onRemove(id)} aria-label={`Remove ${name}`}>
          Remove
        </Button>
      </div>
    </li>
  );
}
