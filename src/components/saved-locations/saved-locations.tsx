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
        <p className={styles.count}>{locations.length} places</p>
      </div>

      <ul>
        {locations.map((item) => (
          <LocationItem location={item} onRemove={onRemove} key={item.id} />
        ))}
      </ul>
    </section>
  );
}
