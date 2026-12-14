import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import type { Units } from '../../types/weather';
import { UnitsSwitcher } from './units-switcher';

describe('UnitsSwitcher', () => {
  it('selects Celsius when units are metric', () => {
    render(<UnitsSwitcher units="metric" onChange={vi.fn<(units: Units) => void>()} />);

    expect(screen.getByRole('radio', { name: 'Celsius' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Fahrenheit' })).not.toBeChecked();
  });

  it('selects Fahrenheit when units are imperial', () => {
    render(<UnitsSwitcher units="imperial" onChange={vi.fn<(units: Units) => void>()} />);

    expect(screen.getByRole('radio', { name: 'Fahrenheit' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Celsius' })).not.toBeChecked();
  });

  it('calls onChange with imperial when Fahrenheit is selected', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn<(units: Units) => void>();

    render(<UnitsSwitcher units="metric" onChange={onChange} />);

    await user.click(screen.getByRole('radio', { name: 'Fahrenheit' }));

    expect(onChange).toHaveBeenCalledExactlyOnceWith('imperial');
  });

  it('calls onChange with metric when Celsius is selected', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn<(units: Units) => void>();

    render(<UnitsSwitcher units="imperial" onChange={onChange} />);

    await user.click(screen.getByRole('radio', { name: 'Celsius' }));

    expect(onChange).toHaveBeenCalledExactlyOnceWith('metric');
  });

  it('updates selection when units prop changes', () => {
    const onChange = vi.fn<(units: Units) => void>();

    const { rerender } = render(<UnitsSwitcher units="metric" onChange={onChange} />);

    rerender(<UnitsSwitcher units="imperial" onChange={onChange} />);

    expect(screen.getByRole('radio', { name: 'Fahrenheit' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Celsius' })).not.toBeChecked();
  });
});
