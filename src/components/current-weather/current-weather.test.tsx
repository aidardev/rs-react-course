import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import type { CurrentWeatherData } from '../../types/weather';
import { CurrentWeather } from './current-weather';

const data: CurrentWeatherData = {
  location: {
    id: 1850147,
    name: 'Tokyo',
    latitude: 35.68,
    longitude: 139.69,
    country: 'Japan',
  },
  units: 'metric',
  weather: {
    temp: 12.4,
    feelsLike: 10,
    humidity: 70,
    windSpeed: 15,
    code: 2,
    fetchedAt: 1760000000000,
  },
};

function createCallbacks() {
  return {
    onRetry: vi.fn<() => void>(),
    onSave: vi.fn<(data: CurrentWeatherData) => void>(),
  };
}

describe('CurrentWeather', () => {
  it('renders the empty state before searching', () => {
    render(<CurrentWeather state={{ status: 'idle' }} {...createCallbacks()} />);

    expect(screen.getByRole('heading', { name: 'Find your city.' })).toBeInTheDocument();

    expect(
      screen.getByText('Search for a city to see its current temperature and weather conditions.'),
    ).toBeInTheDocument();

    expect(screen.queryByRole('button', { name: 'Save location' })).not.toBeInTheDocument();
  });

  it('renders the loading state with the searched city', () => {
    render(<CurrentWeather state={{ status: 'loading', city: 'Tokyo' }} {...createCallbacks()} />);

    expect(screen.getByRole('heading', { name: 'Getting weather' })).toBeInTheDocument();

    expect(screen.getByText('Fetching current conditions for Tokyo.')).toBeInTheDocument();

    expect(screen.queryByRole('button', { name: 'Save location' })).not.toBeInTheDocument();
  });

  it('renders the location and current weather', () => {
    render(<CurrentWeather state={{ status: 'success', data }} {...createCallbacks()} />);

    expect(screen.getByRole('heading', { name: 'Tokyo Japan' })).toBeInTheDocument();

    expect(screen.getByText('12', { exact: true })).toBeInTheDocument();
    expect(screen.getByText('°C', { exact: true })).toBeInTheDocument();
    expect(screen.getByText('Partly cloudy')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Save location' })).toBeInTheDocument();
  });

  it('renders Fahrenheit for imperial units', () => {
    render(
      <CurrentWeather
        state={{
          status: 'success',
          data: {
            ...data,
            units: 'imperial',
          },
        }}
        {...createCallbacks()}
      />,
    );

    expect(screen.getByText('°F', { exact: true })).toBeInTheDocument();
  });

  it('displays the weather update timestamp', () => {
    render(<CurrentWeather state={{ status: 'success', data }} {...createCallbacks()} />);

    const time = screen.getByText(/^\d{2}:\d{2}$/u);

    expect(time).toHaveAttribute('datetime', new Date(data.weather.fetchedAt).toISOString());
  });

  it('calls onSave with current weather data', async () => {
    const user = userEvent.setup();
    const callbacks = createCallbacks();

    render(<CurrentWeather state={{ status: 'success', data }} {...callbacks} />);

    await user.click(screen.getByRole('button', { name: 'Save location' }));

    expect(callbacks.onSave).toHaveBeenCalledExactlyOnceWith(data);
  });

  it('renders an error message when the request fails', () => {
    render(
      <CurrentWeather
        state={{
          status: 'error',
          error: 'City not found',
        }}
        {...createCallbacks()}
      />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('City not found');

    expect(screen.getByRole('heading', { name: /load weather/iu })).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();

    expect(screen.queryByRole('button', { name: 'Save location' })).not.toBeInTheDocument();
  });

  it('calls onRetry when the retry button is clicked', async () => {
    const user = userEvent.setup();
    const callbacks = createCallbacks();

    render(
      <CurrentWeather
        state={{
          status: 'error',
          error: 'Network error',
        }}
        {...callbacks}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Try again' }));

    expect(callbacks.onRetry).toHaveBeenCalledTimes(1);
  });

  it('replaces the loading state with weather after a successful request', () => {
    const callbacks = createCallbacks();

    const { rerender } = render(
      <CurrentWeather state={{ status: 'loading', city: 'Tokyo' }} {...callbacks} />,
    );

    rerender(<CurrentWeather state={{ status: 'success', data }} {...callbacks} />);

    expect(screen.queryByRole('heading', { name: 'Getting weather' })).not.toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Tokyo Japan' })).toBeInTheDocument();
  });
});
