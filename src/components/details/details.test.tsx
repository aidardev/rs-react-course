import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Details } from './details';
import { rick } from '@/test/fixtures/characters';

describe('Details', () => {
  it('displays a loading indicator', () => {
    const onClose = vi.fn<() => void>();

    render(<Details state={{ status: 'loading' }} onClose={onClose} />);

    expect(screen.getByRole('status')).toHaveTextContent(/loading character/iu);
  });

  it('displays an error message', () => {
    const onClose = vi.fn<() => void>();

    render(
      <Details
        state={{ status: 'error', error: 'Couldn’t load this character.', id: '1' }}
        onClose={onClose}
      />,
    );

    expect(screen.getByRole('status')).toHaveTextContent(/couldn’t load this character/iu);
  });

  it('renders character information', () => {
    const onClose = vi.fn<() => void>();

    render(<Details state={{ status: 'success', character: rick, id: '1' }} onClose={onClose} />);

    expect(screen.getByRole('heading', { name: rick.name })).toBeInTheDocument();
    expect(screen.getByText(rick.origin.name)).toBeInTheDocument();
    expect(screen.getByText(rick.location.name)).toBeInTheDocument();
  });

  it('calls onClose when the close button is clicked', async () => {
    const onClose = vi.fn<() => void>();
    const user = userEvent.setup();

    render(<Details state={{ status: 'success', character: rick, id: '1' }} onClose={onClose} />);

    const close = screen.getByRole('button', { name: 'Close details' });

    await user.click(close);

    expect(onClose).toHaveBeenCalledOnce();
  });
});
