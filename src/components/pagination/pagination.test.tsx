import { render, screen } from '@testing-library/react';
import { MemoryRouter, useSearchParams } from 'react-router';
import { Pagination } from './pagination';
import userEvent from '@testing-library/user-event';

function TestPagination() {
  const [searchParams] = useSearchParams();

  const page = Number(searchParams.get('page') ?? '1');

  return <Pagination currentPage={page} totalPages={42} />;
}

describe('Pagination', () => {
  it('does not render when there is only one page', () => {
    render(
      <MemoryRouter>
        <Pagination currentPage={1} totalPages={1} />
      </MemoryRouter>,
    );

    expect(screen.queryByRole('navigation', { name: 'Results pages' })).not.toBeInTheDocument();
  });

  it('marks the current page as active', () => {
    render(
      <MemoryRouter>
        <Pagination currentPage={1} totalPages={42} />
      </MemoryRouter>,
    );

    expect(screen.getByText('1')).toHaveAttribute('aria-current', 'page');
  });

  it('disables the previous arrow on the first page', () => {
    render(
      <MemoryRouter>
        <Pagination currentPage={1} totalPages={42} />
      </MemoryRouter>,
    );

    expect(screen.getByLabelText('Previous page')).toHaveAttribute('aria-disabled', 'true');
  });

  it('disables the next arrow on the last page', () => {
    render(
      <MemoryRouter>
        <Pagination currentPage={42} totalPages={42} />
      </MemoryRouter>,
    );

    expect(screen.getByLabelText('Next page')).toHaveAttribute('aria-disabled', 'true');
  });

  it('preserves search parameters in page links', () => {
    render(
      <MemoryRouter initialEntries={['/?page=1&search=rick']}>
        <Pagination currentPage={1} totalPages={42} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Page 2' })).toHaveAttribute(
      'href',
      '/?page=2&search=rick',
    );
  });

  it('navigates to the selected page when a page link is clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <TestPagination />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('link', { name: 'Page 2' }));

    expect(screen.getByText('2')).toHaveAttribute('aria-current', 'page');
  });
});
