import styles from './WeatherCard.module.css';

const weatherIcons = {
  'Berawan': '⛅',
  'Cerah': '☀️',
  'Hujan': '🌧️',
};

function WeatherCard({ temperature, condition, isCelsius, onToggleUnit }) {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>{weatherIcons[condition] || '🌤️'}</div>
      <div className={styles.temp}>
        <span className={styles.tempValue}>{temperature}</span>
        <span className={styles.unit}>{isCelsius ? '°C' : '°F'}</span>
      </div>
      <div className={styles.condition}>{condition}</div>
      <button className={styles.toggle} onClick={onToggleUnit}>
        Toggle to {isCelsius ? '°F' : '°C'}
      </button>
    </div>
  );
}

export default WeatherCard;
