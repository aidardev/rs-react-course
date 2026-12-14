import { describe, expect, it } from 'vitest';

import { getTemperatureSymbol, getUnitLabel, getWindSpeedUnit } from './units';

describe('getTemperatureSymbol', () => {
  it('returns Celsius symbol for metric units', () => {
    expect(getTemperatureSymbol('metric')).toBe('°C');
  });

  it('returns Fahrenheit symbol for imperial units', () => {
    expect(getTemperatureSymbol('imperial')).toBe('°F');
  });
});

describe('getUnitLabel', () => {
  it('returns Metric label for metric units', () => {
    expect(getUnitLabel('metric')).toBe('Metric');
  });

  it('returns Imperial label for imperial units', () => {
    expect(getUnitLabel('imperial')).toBe('Imperial');
  });
});

describe('getWindSpeedUnit', () => {
  it('returns km/h for metric units', () => {
    expect(getWindSpeedUnit('metric')).toBe('km/h');
  });

  it('returns mph for imperial units', () => {
    expect(getWindSpeedUnit('imperial')).toBe('mph');
  });
});
