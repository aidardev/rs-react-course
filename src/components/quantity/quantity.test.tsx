import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Quantity } from './quantity';

describe('Quantity', () => {
  it('blocks decreases at one but still allows increases', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn<() => void>();
    render(<Quantity name="Mug" value={1} onChange={onChange} />);

    const decrease = screen.getByRole('button', { name: 'Decrease quantity of Mug' });
    expect(decrease).toBeDisabled();
    await user.click(decrease);
    expect(onChange).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: 'Increase quantity of Mug' }));
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it('allows decreasing from two to one', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn<() => void>();
    render(<Quantity name="Mug" value={2} onChange={onChange} />);

    await user.click(screen.getByRole('button', { name: 'Decrease quantity of Mug' }));
    expect(onChange).toHaveBeenCalledWith(1);
  });
});
