import clsx from 'clsx';

import type { SavedLocation } from '../../types/weather';
import { formatTime } from '../../utils/date';
import { getTemperatureSymbol, getUnitLabel } from '../../utils/units';
import { getWeatherDescription } from '../../utils/weather';
import { Button } from '../button/button';

import styles from './location-item.module.css';

interface LocationItemProps {
  location: SavedLocation;
  onRemove: (id: string) => void;
}

export function LocationItem({ location, onRemove }: LocationItemProps) {
  const { id, name, status, units, weather, error } = location;

  const isLoading = status === 'loading';
  const isError = status === 'error';

  const temperature = `${Math.round(weather.temp)}${getTemperatureSymbol(units)}`;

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
        >
          {isLoading ? 'Updating...' : isError ? 'Try again' : 'Refresh'}
          <span className="visually-hidden"> {name}</span>
        </Button>

        <Button variant="link" onClick={() => onRemove(id)}>
          Remove<span className="visually-hidden"> {name}</span>
        </Button>
      </div>
    </li>
  );
}
