import type { Location } from '../types/weather';

export interface GeocodingResponse {
  results?: Location[];
}

export interface WeatherResponse {
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    weather_code: number;
  };
}
