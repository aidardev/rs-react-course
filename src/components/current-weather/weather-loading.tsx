import clsx from 'clsx';

import styles from './current-weather.module.css';

interface WeatherLoadingProps {
  titleId: string;
  city: string;
}

export function WeatherLoading({ titleId, city }: WeatherLoadingProps) {
  return (
    <>
      <div className={styles.state} aria-live="polite">
        <h2 className={styles.place} id={titleId}>
          Getting weather
          <span className={styles.loadingDot} aria-hidden="true" />
        </h2>

        <p className={styles.stateDescription}>Fetching current conditions for {city}.</p>
      </div>

      <div className={styles.skeleton} aria-hidden="true">
        <div className={clsx(styles.temp, styles.skeletonTemp)}>
          <span className={styles.skeletonBlock} />
          <span className={styles.skeletonBlock} />
        </div>

        <div className={styles.condition}>
          <span className={clsx(styles.skeletonBlock, styles.skeletonCondition)} />
        </div>

        <div className={styles.skeletonFacts}>
          {['Feels like', 'Wind', 'Humidity'].map((label) => (
            <div className={styles.skeletonFact} key={label}>
              <p className={styles.skeletonFactLabel}>{label}</p>

              <span className={clsx(styles.skeletonBlock, styles.skeletonValue)} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
