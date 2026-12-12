import type { SavedLocation } from '../../types/weather';
import { LocationItem } from '../location-item/location-item';

import styles from './saved-locations.module.css';

const demoLocations = [
  {
    id: 'reykjavik',
    name: 'Reykjavík',
    latitude: 64.15,
    longitude: -21.94,
    units: 'metric',
    status: 'success',
    weather: {
      temp: 2,
      feelsLike: -3,
      windSpeed: 21,
      humidity: 82,
      code: 71,
      fetchedAt: Date.parse('2026-12-09T14:02:00Z'),
    },
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    latitude: 35.68,
    longitude: 139.69,
    units: 'imperial',
    status: 'success',
    weather: {
      temp: 64,
      feelsLike: 62,
      windSpeed: 8,
      humidity: 48,
      code: 0,
      fetchedAt: Date.parse('2026-12-09T13:58:00Z'),
    },
  },
  {
    id: 'nairobi',
    name: 'Nairobi',
    latitude: -1.29,
    longitude: 36.82,
    units: 'metric',
    status: 'loading',
    weather: {
      temp: 24,
      feelsLike: 25,
      windSpeed: 12,
      humidity: 65,
      code: 2,
      fetchedAt: Date.parse('2026-12-09T11:40:00Z'),
    },
  },
  {
    id: 'montreal',
    name: 'Montréal',
    latitude: 45.5,
    longitude: -73.57,
    units: 'metric',
    status: 'error',
    error: 'Couldn’t reach the weather service. Check your connection and try again.',
  },
  {
    id: 'lisbon',
    name: 'Lisbon',
    latitude: 38.72,
    longitude: -9.14,
    units: 'metric',
    status: 'idle',
  },
] as const satisfies readonly SavedLocation[];

export function SavedLocations() {
  return (
    <section className={styles.saved} aria-labelledby="saved-title">
      <div className={styles.header}>
        <h2 className={styles.title} id="saved-title">
          Saved locations
        </h2>
        <p className={styles.count}>{demoLocations.length} places</p>
      </div>

      <ul>
        {demoLocations.map((item) => (
          <LocationItem {...item} key={item.id} />
        ))}
      </ul>
    </section>
  );
}
