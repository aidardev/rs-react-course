import { Button } from '../button/button';

import styles from './current-weather.module.css';

interface WeatherErrorProps {
  titleId: string;
  message: string;
  onRetry: () => void;
}

export function WeatherError({ titleId, message, onRetry }: WeatherErrorProps) {
  return (
    <>
      <div className={styles.state} role="alert">
        <p className={styles.stateError}>Request failed</p>

        <h2 className={styles.stateTitle} id={titleId}>
          Couldn’t load weather.
        </h2>

        <p className={styles.stateDescription}>{message}</p>
      </div>

      <div className={styles.footer}>
        <Button variant="outline" onClick={onRetry}>
          Try again
        </Button>
      </div>
    </>
  );
}
