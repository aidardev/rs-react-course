import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';

import { App } from './App';
import { store } from './app/store';
import { ThemeProvider } from './context/theme/theme-provider';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    render(
      <Provider store={store}>
        <ThemeProvider>
          <MemoryRouter>
            <App />
          </MemoryRouter>
        </ThemeProvider>
      </Provider>,
    );
    expect(screen.getByRole('heading', { name: /all products/iu })).toBeInTheDocument();
  });
});
