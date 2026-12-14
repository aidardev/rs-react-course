import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { Weather } from '../../types/weather';
import { WeatherFacts } from './weather-facts';

const weather: Weather = {
  temp: 12,
  feelsLike: 10.4,
  humidity: 70.3,
  windSpeed: 15.7,
  code: 2,
  fetchedAt: 1760000000000,
};

describe('WeatherFacts', () => {
  it('renders weather fact labels', () => {
    render(<WeatherFacts weather={weather} units="metric" />);

    expect(screen.getByText('Feels like')).toBeInTheDocument();
    expect(screen.getByText('Wind')).toBeInTheDocument();
    expect(screen.getByText('Humidity')).toBeInTheDocument();
  });

  it('renders rounded weather values in metric units', () => {
    render(<WeatherFacts weather={weather} units="metric" />);

    expect(screen.getByText('10°C')).toBeInTheDocument();
    expect(screen.getByText('16 km/h')).toBeInTheDocument();
    expect(screen.getByText('70%')).toBeInTheDocument();
  });

  it('renders weather values in imperial units', () => {
    render(<WeatherFacts weather={weather} units="imperial" />);

    expect(screen.getByText('10°F')).toBeInTheDocument();
    expect(screen.getByText('16 mph')).toBeInTheDocument();
    expect(screen.getByText('70%')).toBeInTheDocument();
  });
});
