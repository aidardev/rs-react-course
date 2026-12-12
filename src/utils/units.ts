import type { Units } from '../types/weather';

export function getTemperatureSymbol(units: Units): string {
  return units === 'metric' ? '°C' : '°F';
}

export function getUnitLabel(units: Units): string {
  return units === 'metric' ? 'Metric' : 'Imperial';
}

export function getWindSpeedUnit(units: Units): string {
  return units === 'metric' ? 'km/h' : 'mph';
}
