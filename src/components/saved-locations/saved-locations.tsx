import type { SavedLocation, Weather } from '../../types/weather';
import { LocationItem } from '../location-item/location-item';

import styles from './saved-locations.module.css';

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefreshStart: (id: string) => void;
  onRefreshSuccess: (id: string, weather: Weather) => void;
  onRefreshError: (id: string, error: string) => void;
}

export function SavedLocations({
  locations,
  onRemove,
  onRefreshStart,
  onRefreshSuccess,
  onRefreshError,
}: SavedLocationsProps) {
  return (
    <section className={styles.saved} aria-labelledby="saved-title">
      <div className={styles.header}>
        <h2 className={styles.title} id="saved-title">
          Saved locations
        </h2>
        <p className={styles.count}>
          {locations.length} {locations.length === 1 ? 'place' : 'places'}
        </p>
      </div>

      {locations.length === 0 ? (
        <div className={styles.empty}>
          <h3 className={styles.emptyTitle}>No saved locations yet</h3>
          <p className={styles.emptyDescription}>
            Search for a city and select Save location to keep its weather here.
          </p>
        </div>
      ) : (
        <ul>
          {locations.map((item) => (
            <LocationItem
              location={item}
              onRemove={onRemove}
              onRefreshStart={onRefreshStart}
              onRefreshSuccess={onRefreshSuccess}
              onRefreshError={onRefreshError}
              key={item.id}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
