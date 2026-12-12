export type Units = 'metric' | 'imperial';

export type Status = 'idle' | 'loading' | 'success' | 'error';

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
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: Weather;
  status: Status;
  error?: string;
}

export interface SearchParams {
  city: string;
  units: Units;
}
