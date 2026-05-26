import styles from './WeatherDetails.module.css';

function WeatherDetails({ humidity, windSpeed, uvIndex }) {
  return (
    <div className={styles.container}>
      <div className={styles.detail}>
        <span className={styles.label}>Humidity</span>
        <span className={styles.value}>{humidity}%</span>
      </div>
      <div className={styles.detail}>
        <span className={styles.label}>Wind Speed</span>
        <span className={styles.value}>{windSpeed} km/h</span>
      </div>
      <div className={styles.detail}>
        <span className={styles.label}>UV Index</span>
        <span className={styles.value}>{uvIndex}</span>
      </div>
    </div>
  );
}

export default WeatherDetails;
