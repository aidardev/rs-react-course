import styles from './current-weather.module.css';

interface WeatherEmptyProps {
  titleId: string;
}

export function WeatherEmpty({ titleId }: WeatherEmptyProps) {
  return (
    <div className={styles.state}>
      <h2 className={styles.stateTitle} id={titleId}>
        Find your city.
      </h2>

      <p className={styles.stateDescription}>
        Search for a city to see its current temperature and weather conditions.
      </p>
    </div>
  );
}
