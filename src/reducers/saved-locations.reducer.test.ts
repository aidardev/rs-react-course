import { describe, expect, it } from 'vitest';

import type { SavedLocation } from '../types/weather';
import { savedLocationsReducer } from './saved-locations.reducer';

const tokyo: SavedLocation = {
  id: 'saved-tokyo',
  locationId: 1850147,
  name: 'Tokyo',
  latitude: 35.68,
  longitude: 139.69,
  units: 'metric',
  status: 'success',
  weather: {
    temp: 12,
    feelsLike: 10,
    humidity: 70,
    windSpeed: 15,
    code: 2,
    fetchedAt: 1760000000000,
  },
};

const almaty: SavedLocation = {
  ...tokyo,
  id: 'saved-almaty',
  locationId: 1526384,
  name: 'Almaty',
  latitude: 43.24,
  longitude: 76.89,
};

describe('savedLocationsReducer', () => {
  it('adds a location to the list', () => {
    const result = savedLocationsReducer([], {
      type: 'add',
      location: tokyo,
    });

    expect(result).toEqual([tokyo]);
  });

  it('adds a different location to an existing list', () => {
    const result = savedLocationsReducer([tokyo], {
      type: 'add',
      location: almaty,
    });

    expect(result).toEqual([tokyo, almaty]);
  });

  it('does not add a duplicate location', () => {
    const locations = [tokyo];

    const result = savedLocationsReducer(locations, {
      type: 'add',
      location: { ...tokyo, id: 'another-id' },
    });

    expect(result).toBe(locations);
  });

  it('allows the same location with different units', () => {
    const imperialTokyo: SavedLocation = {
      ...tokyo,
      id: 'saved-tokyo-imperial',
      units: 'imperial',
    };

    const result = savedLocationsReducer([tokyo], {
      type: 'add',
      location: imperialTokyo,
    });

    expect(result).toEqual([tokyo, imperialTokyo]);
  });

  it('removes only the specified location', () => {
    const result = savedLocationsReducer([tokyo, almaty], {
      type: 'remove',
      id: tokyo.id,
    });

    expect(result).toEqual([almaty]);
  });

  it('preserves locations when removing an unknown location', () => {
    const result = savedLocationsReducer([tokyo, almaty], {
      type: 'remove',
      id: 'unknown-id',
    });

    expect(result).toEqual([tokyo, almaty]);
  });

  it('sets the location to loading and clears its error', () => {
    const failedTokyo: SavedLocation = {
      ...tokyo,
      status: 'error',
      error: 'Network error',
    };

    const result = savedLocationsReducer([failedTokyo, almaty], {
      type: 'refreshStart',
      id: tokyo.id,
    });

    expect(result[0]).toEqual({
      ...failedTokyo,
      status: 'loading',
      error: undefined,
    });

    expect(result[1]).toBe(almaty);
  });

  it('updates weather and sets location status to success', () => {
    const loadingTokyo: SavedLocation = {
      ...tokyo,
      status: 'loading',
    };

    const updatedWeather = {
      ...tokyo.weather,
      temp: 15,
      fetchedAt: tokyo.weather.fetchedAt + 1000,
    };

    const result = savedLocationsReducer([loadingTokyo, almaty], {
      type: 'refreshSuccess',
      weather: updatedWeather,
      id: tokyo.id,
    });

    expect(result[0]).toEqual({
      ...loadingTokyo,
      status: 'success',
      weather: updatedWeather,
    });

    expect(result[1]).toBe(almaty);
  });

  it('sets the location to error and preserves previous weather', () => {
    const loadingTokyo: SavedLocation = {
      ...tokyo,
      status: 'loading',
    };

    const result = savedLocationsReducer([loadingTokyo, almaty], {
      type: 'refreshError',
      id: tokyo.id,
      error: 'Network error',
    });

    expect(result[0]).toEqual({
      ...loadingTokyo,
      status: 'error',
      error: 'Network error',
    });

    expect(result[1]).toBe(almaty);
  });

  it('does not restore a removed location on refresh success', () => {
    const result = savedLocationsReducer([almaty], {
      type: 'refreshSuccess',
      id: tokyo.id,
      weather: tokyo.weather,
    });

    expect(result).toEqual([almaty]);
  });
});
