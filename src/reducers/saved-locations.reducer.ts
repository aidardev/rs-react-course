import type { SavedLocation, Weather } from '../types/weather';

type SavedLocationsAction =
  | {
      type: 'add';
      location: SavedLocation;
    }
  | {
      type: 'remove';
      id: string;
    }
  | {
      type: 'refreshStart';
      id: string;
    }
  | {
      type: 'refreshSuccess';
      id: string;
      weather: Weather;
    }
  | {
      type: 'refreshError';
      id: string;
      error: string;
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
    case 'refreshStart': {
      return locations.map((location) => {
        if (location.id === action.id) {
          return {
            ...location,
            status: 'loading',
            error: undefined,
          };
        }
        return location;
      });
    }
    case 'refreshSuccess': {
      return locations.map((location) => {
        if (location.id === action.id) {
          return {
            ...location,
            status: 'success',
            weather: action.weather,
          };
        }
        return location;
      });
    }
    case 'refreshError': {
      return locations.map((location) => {
        if (location.id === action.id) {
          return {
            ...location,
            status: 'error',
            error: action.error,
          };
        }
        return location;
      });
    }
  }
}
