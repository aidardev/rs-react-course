import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import type { SearchParams } from '../../types/weather';
import { SearchForm } from './search-form';

describe('SearchForm', () => {
  it('renders an empty input and selects metric units by default', () => {
    render(<SearchForm onSubmit={vi.fn<(data: SearchParams) => void>()} />);

    expect(screen.getByRole('searchbox', { name: 'City' })).toHaveValue('');
    expect(screen.getByRole('radio', { name: 'Celsius' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Fahrenheit' })).not.toBeChecked();
  });

  it('submits the city with metric units', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn<(data: SearchParams) => void>();

    render(<SearchForm onSubmit={onSubmit} />);

    await user.type(screen.getByRole('searchbox'), 'Tokyo');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith({
      city: 'Tokyo',
      units: 'metric',
    });
  });

  it('submits the city with imperial units', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn<(data: SearchParams) => void>();

    render(<SearchForm onSubmit={onSubmit} />);

    await user.type(screen.getByRole('searchbox'), 'Tokyo');
    await user.click(screen.getByRole('radio', { name: 'Fahrenheit' }));
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith({
      city: 'Tokyo',
      units: 'imperial',
    });
  });

  it('trims whitespace from the city name', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn<(data: SearchParams) => void>();

    render(<SearchForm onSubmit={onSubmit} />);

    await user.type(screen.getByRole('searchbox'), '  Tokyo  ');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith({
      city: 'Tokyo',
      units: 'metric',
    });
  });

  it('does not submit an empty city', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn<(data: SearchParams) => void>();

    render(<SearchForm onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('does not submit a whitespace-only city', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn<(data: SearchParams) => void>();

    render(<SearchForm onSubmit={onSubmit} />);

    await user.type(screen.getByRole('searchbox'), '   ');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits the form when Enter is pressed', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn<(data: SearchParams) => void>();

    render(<SearchForm onSubmit={onSubmit} />);

    await user.type(screen.getByRole('searchbox'), 'Tokyo{Enter}');

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith({
      city: 'Tokyo',
      units: 'metric',
    });
  });
});
