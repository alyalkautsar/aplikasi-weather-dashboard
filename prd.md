Buatkan aplikasi Weather Dashboard menggunakan ReactJS + Vite dengan spesifikasi berikut:

## Tech Stack
- Framework: ReactJS dengan Vite
- Styling: CSS Modules (setiap komponen punya file .module.css sendiri)
- State Management: useState (React Hook)

## Struktur Komponen
Buat komponen-komponen berikut, masing-masing dengan file CSS Modules-nya sendiri:

1. `App.jsx` + `App.module.css` — root komponen, layout utama
2. `components/Header/Header.jsx` + `Header.module.css` — nama kota & tanggal
3. `components/WeatherCard/WeatherCard.jsx` + `WeatherCard.module.css` — suhu utama & kondisi cuaca
4. `components/WeatherDetails/WeatherDetails.jsx` + `WeatherDetails.module.css` — kelembaban, angin, UV index
5. `components/Forecast/Forecast.jsx` + `Forecast.module.css` — prakiraan 5 hari ke depan

## Data
Gunakan data statis lokal (hardcoded), simpan di `src/data/weatherData.js`:
- Kota: Bandung
- Suhu: 22°C
- Kondisi: Berawan
- Kelembaban: 80%
- Kecepatan Angin: 15 km/h
- UV Index: 3
- Forecast 5 hari dengan variasi cuaca

## State Management
Gunakan `useState` untuk:
- Menyimpan data cuaca aktif
- Toggle tampilan satuan suhu (Celsius / Fahrenheit)

## Styling (CSS Modules)
- Tema dark modern (background gelap #0f0f1a, aksen biru/ungu)
- Setiap komponen WAJIB menggunakan CSS Modules (import styles from './NamaKomponen.module.css')
- Responsive untuk mobile dan desktop
- Card dengan efek glassmorphism (backdrop-filter: blur)
- Animasi hover pada card forecast

## Struktur Folder
src/
├── components/
│   ├── Header/
│   │   ├── Header.jsx
│   │   └── Header.module.css
│   ├── WeatherCard/
│   │   ├── WeatherCard.jsx
│   │   └── WeatherCard.module.css
│   ├── WeatherDetails/
│   │   ├── WeatherDetails.jsx
│   │   └── WeatherDetails.module.css
│   └── Forecast/
│       ├── Forecast.jsx
│       └── Forecast.module.css
├── data/
│   └── weatherData.js
├── App.jsx
├── App.module.css
└── main.jsx

## Catatan Penting
- JANGAN gunakan inline style atau file CSS global (kecuali reset/base di index.css)
- Semua className harus menggunakan styles.namaClass dari CSS Modules
- Gunakan emoji atau unicode untuk ikon cuaca (☀️ ⛅ 🌧️ dll), tidak perlu library ikon
- Pastikan project langsung bisa dijalankan dengan `npm run dev`