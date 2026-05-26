const weatherData = {
  city: 'Bandung',
  current: {
    temperature: 22,
    condition: 'Berawan',
    humidity: 80,
    windSpeed: 15,
    uvIndex: 3,
  },
  forecast: [
    { day: 'Senin', temp: 23, condition: 'Berawan' },
    { day: 'Selasa', temp: 24, condition: 'Cerah' },
    { day: 'Rabu', temp: 21, condition: 'Hujan' },
    { day: 'Kamis', temp: 22, condition: 'Berawan' },
    { day: 'Jumat', temp: 25, condition: 'Cerah' },
  ],
};

export default weatherData;
