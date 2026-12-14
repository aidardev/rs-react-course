import { Component, type ReactNode, type ErrorInfo } from 'react';

import { Button } from '../button/button';

import styles from './error-boundary.module.css';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error(error, info.componentStack);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <>
          <header className={styles.header}>
            <span className={styles.brand}>Weather</span>
          </header>

          <main className={styles.fallback} id="main" tabIndex={-1}>
            <h1 className={styles.title}>Something went wrong.</h1>

            <p className={styles.description}>
              We couldn&apos;t display the weather dashboard. Reload the page to try again.
            </p>

            <Button variant="outline" onClick={() => window.location.reload()}>
              Reload page
            </Button>
          </main>
        </>
      );
    }

    return this.props.children;
  }
}
