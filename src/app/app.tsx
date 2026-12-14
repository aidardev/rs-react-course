import { useCallback, useReducer, useState } from 'react';

import { CurrentWeather } from '../components/current-weather/current-weather';
import { Header } from '../components/header/header';
import { SavedLocations } from '../components/saved-locations/saved-locations';
import { SearchForm } from '../components/search-form/search-form';
import { useCurrentWeather } from '../hooks/use-current-weather';
import { readStorage, useLocalStorage } from '../hooks/use-local-storage';
import { savedLocationsReducer } from '../reducers/saved-locations.reducer';
import type { CurrentWeatherData, SavedLocation, SearchParams, Weather } from '../types/weather';

import styles from './app.module.css';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

const STORAGE_KEY = 'weather-dashboard:saved-locations';

export function App() {
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);
  const [locations, dispatch] = useReducer(savedLocationsReducer, [], () => {
    const saved = readStorage<SavedLocation[]>(STORAGE_KEY, []);

    return saved.map((location) => ({
      ...location,
      status: 'success',
      error: undefined,
    }));
  });

  useLocalStorage(STORAGE_KEY, locations);

  const state = useCurrentWeather(searchParams);

  function handleSearchSubmit(params: SearchParams) {
    setSearchParams(params);
  }

  function handleRetry() {
    if (!searchParams) return;

    setSearchParams({ ...searchParams });
  }

  function handleSave(data: CurrentWeatherData) {
    const { location, weather, units } = data;

    const savedLocation: SavedLocation = {
      id: crypto.randomUUID(),
      locationId: location.id,
      latitude: location.latitude,
      longitude: location.longitude,
      name: location.name,
      status: 'success',
      units,
      weather,
    };

    dispatch({
      type: 'add',
      location: savedLocation,
    });
  }

  function handleRemove(id: string) {
    dispatch({
      type: 'remove',
      id: id,
    });
  }

  function handleRefreshStart(id: string) {
    dispatch({
      type: 'refreshStart',
      id: id,
    });
  }

  const handleRefreshSuccess = useCallback((id: string, weather: Weather) => {
    dispatch({
      type: 'refreshSuccess',
      id,
      weather,
    });
  }, []);

  const handleRefreshError = useCallback((id: string, error: string) => {
    dispatch({
      type: 'refreshError',
      id,
      error,
    });
  }, []);

  return (
    <>
      <Header />
      <main className={styles.layout} id="main" tabIndex={-1}>
        <div className={styles.layoutMain}>
          <SearchForm onSubmit={handleSearchSubmit} />
          <CurrentWeather state={state} onRetry={handleRetry} onSave={handleSave} />
        </div>
        <SavedLocations
          locations={locations}
          onRemove={handleRemove}
          onRefreshStart={handleRefreshStart}
          onRefreshSuccess={handleRefreshSuccess}
          onRefreshError={handleRefreshError}
        />
      </main>
    </>
  );
}
