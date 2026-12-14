import type { Units, Weather } from '../types/weather';
import { fetchJson } from './api-client';
import { WEATHER_URL } from './endpoints';
import type { WeatherResponse } from './types';

type WeatherParams = {
  latitude: number;
  longitude: number;
  units: Units;
};

export async function fetchWeather(
  { latitude, longitude, units }: WeatherParams,
  signal?: AbortSignal,
): Promise<Weather> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    temperature_unit: units === 'metric' ? 'celsius' : 'fahrenheit',
    wind_speed_unit: units === 'metric' ? 'kmh' : 'mph',
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code',
  });

  const { current } = await fetchJson<WeatherResponse>(`${WEATHER_URL}?${params}`, { signal });

  return {
    code: current.weather_code,
    temp: current.temperature_2m,
    feelsLike: current.apparent_temperature,
    fetchedAt: Date.now(),
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
  };
}
