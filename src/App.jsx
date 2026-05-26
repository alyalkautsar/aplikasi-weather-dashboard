import { useState } from 'react';
import Header from './components/Header/Header';
import WeatherCard from './components/WeatherCard/WeatherCard';
import WeatherDetails from './components/WeatherDetails/WeatherDetails';
import Forecast from './components/Forecast/Forecast';
import weatherData from './data/weatherData';
import styles from './App.module.css';

function App() {
  const [weather, setWeather] = useState(weatherData);
  const [isCelsius, setIsCelsius] = useState(true);

  const convertTemp = (temp) => {
    if (isCelsius) return temp;
    return Math.round((temp * 9) / 5 + 32);
  };

  return (
    <div className={styles.container}>
      <Header city={weather.city} />
      <main className={styles.main}>
        <WeatherCard
          temperature={convertTemp(weather.current.temperature)}
          condition={weather.current.condition}
          isCelsius={isCelsius}
          onToggleUnit={() => setIsCelsius(!isCelsius)}
        />
        <WeatherDetails
          humidity={weather.current.humidity}
          windSpeed={weather.current.windSpeed}
          uvIndex={weather.current.uvIndex}
        />
        <Forecast forecast={weather.forecast} isCelsius={isCelsius} convertTemp={convertTemp} />
      </main>
    </div>
  );
}

export default App;
