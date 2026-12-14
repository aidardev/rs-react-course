import type { SavedLocation } from '../../types/weather';
import { LocationItem } from '../location-item/location-item';

import styles from './saved-locations.module.css';

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
}

export function SavedLocations({ locations, onRemove }: SavedLocationsProps) {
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
            <LocationItem location={item} onRemove={onRemove} key={item.id} />
          ))}
        </ul>
      )}
    </section>
  );
}
