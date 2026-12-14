import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { fetchWeather } from '../../api/weather';
import type { SavedLocation, Weather } from '../../types/weather';
import { SavedLocations } from './saved-locations';

vi.mock('../../api/weather');

const fetchWeatherMock = vi.mocked(fetchWeather);

const tokyo: SavedLocation = {
  id: 'saved-tokyo',
  locationId: 1850147,
  name: 'Tokyo',
  latitude: 35.68,
  longitude: 139.69,
  units: 'metric',
  status: 'success',
  weather: {
    temp: 12.4,
    feelsLike: 10,
    humidity: 70,
    windSpeed: 15,
    code: 2,
    fetchedAt: 1760000000000,
  },
};

const almaty: SavedLocation = {
  ...tokyo,
  id: 'saved-almaty',
  locationId: 1526384,
  name: 'Almaty',
  latitude: 43.24,
  longitude: 76.89,
};

const updatedWeather: Weather = {
  ...tokyo.weather,
  temp: 18,
  fetchedAt: tokyo.weather.fetchedAt + 1000,
};

function createCallbacks() {
  return {
    onRemove: vi.fn<(id: string) => void>(),
    onRefreshStart: vi.fn<(id: string) => void>(),
    onRefreshSuccess: vi.fn<(id: string, weather: Weather) => void>(),
    onRefreshError: vi.fn<(id: string, error: string) => void>(),
  };
}

describe('SavedLocations', () => {
  beforeEach(() => {
    fetchWeatherMock.mockReset();
    fetchWeatherMock.mockResolvedValue(updatedWeather);
  });

  it('renders the empty state when no locations are saved', () => {
    render(<SavedLocations locations={[]} {...createCallbacks()} />);

    expect(screen.getByRole('heading', { name: 'Saved locations' })).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'No saved locations yet' })).toBeInTheDocument();

    expect(screen.getByText('0 places')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('renders a single saved location', () => {
    render(<SavedLocations locations={[tokyo]} {...createCallbacks()} />);

    expect(screen.getByText('1 place')).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Tokyo' })).toBeInTheDocument();

    expect(screen.getByText('12°C')).toBeInTheDocument();
    expect(screen.getByText(/Partly cloudy · Metric/u)).toBeInTheDocument();

    expect(fetchWeatherMock).not.toHaveBeenCalled();
  });

  it('renders multiple saved locations', () => {
    render(<SavedLocations locations={[tokyo, almaty]} {...createCallbacks()} />);

    expect(screen.getByText('2 places')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);

    expect(screen.getByRole('heading', { name: 'Tokyo' })).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Almaty' })).toBeInTheDocument();
  });

  it('renders imperial units correctly', () => {
    render(<SavedLocations locations={[{ ...tokyo, units: 'imperial' }]} {...createCallbacks()} />);

    expect(screen.getByText('12°F')).toBeInTheDocument();
    expect(screen.getByText(/Partly cloudy · Imperial/u)).toBeInTheDocument();
  });

  it('calls onRemove with the selected location id', async () => {
    const user = userEvent.setup();
    const callbacks = createCallbacks();

    render(<SavedLocations locations={[tokyo, almaty]} {...callbacks} />);

    await user.click(screen.getByRole('button', { name: 'Remove Tokyo' }));

    expect(callbacks.onRemove).toHaveBeenCalledExactlyOnceWith(tokyo.id);
  });

  it('calls onRefreshStart with the selected location id', async () => {
    const user = userEvent.setup();
    const callbacks = createCallbacks();

    render(<SavedLocations locations={[tokyo, almaty]} {...callbacks} />);

    await user.click(screen.getByRole('button', { name: 'Refresh Tokyo' }));

    expect(callbacks.onRefreshStart).toHaveBeenCalledExactlyOnceWith(tokyo.id);
  });

  it('preserves previous weather and disables refresh while loading', () => {
    fetchWeatherMock.mockImplementation(() => new Promise(() => {}));

    render(<SavedLocations locations={[{ ...tokyo, status: 'loading' }]} {...createCallbacks()} />);

    expect(screen.getByText('12°C')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Updating... Tokyo' })).toBeDisabled();

    expect(screen.getByRole('button', { name: 'Remove Tokyo' })).toBeEnabled();

    expect(screen.getByText('Updating weather for Tokyo')).toBeInTheDocument();
  });

  it('fetches updated weather when location status becomes loading', async () => {
    const callbacks = createCallbacks();

    const { rerender } = render(<SavedLocations locations={[tokyo]} {...callbacks} />);

    rerender(<SavedLocations locations={[{ ...tokyo, status: 'loading' }]} {...callbacks} />);

    await waitFor(() => {
      expect(callbacks.onRefreshSuccess).toHaveBeenCalledExactlyOnceWith(tokyo.id, updatedWeather);
    });

    expect(fetchWeatherMock).toHaveBeenCalledExactlyOnceWith(
      {
        latitude: tokyo.latitude,
        longitude: tokyo.longitude,
        units: tokyo.units,
      },
      expect.any(AbortSignal),
    );
  });

  it('calls onRefreshError when the request fails', async () => {
    const callbacks = createCallbacks();

    fetchWeatherMock.mockRejectedValue(new Error('Network error'));

    render(<SavedLocations locations={[{ ...tokyo, status: 'loading' }]} {...callbacks} />);

    await waitFor(() => {
      expect(callbacks.onRefreshError).toHaveBeenCalledExactlyOnceWith(tokyo.id, 'Network error');
    });

    expect(callbacks.onRefreshSuccess).not.toHaveBeenCalled();
  });

  it('uses a fallback message for non-Error rejections', async () => {
    const callbacks = createCallbacks();

    fetchWeatherMock.mockRejectedValue('Unknown error');

    render(<SavedLocations locations={[{ ...tokyo, status: 'loading' }]} {...callbacks} />);

    await waitFor(() => {
      expect(callbacks.onRefreshError).toHaveBeenCalledExactlyOnceWith(
        tokyo.id,
        'Failed to load weather',
      );
    });
  });

  it('displays refresh errors and preserves previous weather', () => {
    render(
      <SavedLocations
        locations={[
          {
            ...tokyo,
            status: 'error',
            error: 'Network error',
          },
        ]}
        {...createCallbacks()}
      />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Network error');
    expect(screen.getByText('12°C')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Try again Tokyo' })).toBeEnabled();
  });

  it('calls onRefreshStart when retry is clicked', async () => {
    const user = userEvent.setup();
    const callbacks = createCallbacks();

    render(
      <SavedLocations
        locations={[
          {
            ...tokyo,
            status: 'error',
            error: 'Network error',
          },
        ]}
        {...callbacks}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Try again Tokyo' }));

    expect(callbacks.onRefreshStart).toHaveBeenCalledExactlyOnceWith(tokyo.id);
  });

  it('aborts the request when a loading location is removed', () => {
    fetchWeatherMock.mockImplementation(() => new Promise(() => {}));

    const callbacks = createCallbacks();

    const { rerender } = render(
      <SavedLocations locations={[{ ...tokyo, status: 'loading' }, almaty]} {...callbacks} />,
    );

    const signal = fetchWeatherMock.mock.calls[0]![1]!;

    expect(signal.aborted).toBe(false);

    rerender(<SavedLocations locations={[almaty]} {...callbacks} />);

    expect(signal.aborted).toBe(true);

    expect(screen.queryByRole('heading', { name: 'Tokyo' })).not.toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Almaty' })).toBeInTheDocument();
  });

  it('ignores successful responses from aborted requests', async () => {
    let resolveWeather!: (weather: Weather) => void;

    fetchWeatherMock.mockImplementation(
      () =>
        new Promise<Weather>((resolve) => {
          resolveWeather = resolve;
        }),
    );

    const callbacks = createCallbacks();

    const { unmount } = render(
      <SavedLocations locations={[{ ...tokyo, status: 'loading' }]} {...callbacks} />,
    );

    unmount();

    await act(() => {
      resolveWeather(updatedWeather);
    });

    expect(callbacks.onRefreshSuccess).not.toHaveBeenCalled();
    expect(callbacks.onRefreshError).not.toHaveBeenCalled();
  });

  it('ignores errors from aborted requests', () => {
    let rejectWeather!: (error: Error) => void;

    fetchWeatherMock.mockImplementation(
      () =>
        new Promise<Weather>((_, reject) => {
          rejectWeather = reject;
        }),
    );

    const callbacks = createCallbacks();

    const { unmount } = render(
      <SavedLocations locations={[{ ...tokyo, status: 'loading' }]} {...callbacks} />,
    );

    unmount();

    act(() => {
      rejectWeather(new Error('Request aborted'));
    });

    expect(callbacks.onRefreshError).not.toHaveBeenCalled();
    expect(callbacks.onRefreshSuccess).not.toHaveBeenCalled();
  });
});
