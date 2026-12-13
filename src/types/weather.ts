export type Units = 'metric' | 'imperial';

export type Status = 'idle' | 'loading' | 'success' | 'error';

export type SavedLocationStatus = Exclude<Status, 'idle'>;

export interface Location {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
}

export interface Weather {
  temp: number;
  feelsLike: number;
  windSpeed: number;
  humidity: number;
  code: number;
  fetchedAt: number;
}

export interface CurrentWeatherData {
  location: Location;
  weather: Weather;
  units: Units;
}

export interface SavedLocation {
  id: string;
  locationId: number;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather: Weather;
  status: SavedLocationStatus;
  error?: string;
}

export interface SearchParams {
  city: string;
  units: Units;
}

export type CurrentWeatherState =
  | { status: 'idle' }
  | { status: 'loading'; city: string }
  | { status: 'success'; data: CurrentWeatherData }
  | { status: 'error'; error: string };
