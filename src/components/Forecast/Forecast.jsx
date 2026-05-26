import styles from './Forecast.module.css';

const weatherIcons = {
  'Berawan': '⛅',
  'Cerah': '☀️',
  'Hujan': '🌧️',
};

function Forecast({ forecast, isCelsius, convertTemp }) {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>5-Day Forecast</h2>
      <div className={styles.grid}>
        {forecast.map((day, index) => (
          <div key={index} className={styles.card}>
            <span className={styles.day}>{day.day}</span>
            <span className={styles.icon}>{weatherIcons[day.condition] || '🌤️'}</span>
            <span className={styles.temp}>
              {convertTemp(day.temp)}{isCelsius ? '°C' : '°F'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Forecast;
