import type { SavedLocation } from '../types/weather';

type SavedLocationsAction =
  | {
      type: 'add';
      location: SavedLocation;
    }
  | {
      type: 'remove';
      id: string;
    };

export function savedLocationsReducer(
  locations: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'add': {
      const isDuplicate = locations.some((location) => {
        return (
          location.locationId === action.location.locationId &&
          location.units === action.location.units
        );
      });

      if (isDuplicate) {
        return locations;
      }

      return [...locations, action.location];
    }
    case 'remove': {
      return locations.filter((item) => item.id !== action.id);
    }
  }
}
