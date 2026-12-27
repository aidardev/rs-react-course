import { HttpError } from './http-error';

export async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new HttpError(response.status);
  }

  return response.json();
}
