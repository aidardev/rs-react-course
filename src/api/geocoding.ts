import type { Location } from '../types/weather';
import { fetchJson } from './api-client';
import { GEOCODING_URL } from './endpoints';
import type { GeocodingResponse } from './types';

export async function fetchLocation(city: string, signal?: AbortSignal): Promise<Location | null> {
  const params = new URLSearchParams({
    name: city,
    count: '1',
    language: 'en',
  });

  const response = await fetchJson<GeocodingResponse>(`${GEOCODING_URL}?${params}`, { signal });

  const rawLocation = response?.results?.[0];
  if (!rawLocation) return null;

  return {
    id: rawLocation.id,
    latitude: rawLocation.latitude,
    longitude: rawLocation.longitude,
    name: rawLocation.name,
    country: rawLocation.country,
  };
}
