Jurnal Vibecoding & Rekayasa Perangkat Lunak

Nama: Aly Al Kautsar
Kelas: 11
Nama Proyek: Aplikasi Weather Dashboard
Link Vercel: [Belum ada]

1. Definisi Stack & Arsitektur

- Lingkungan Pengembangan: ReactJS dengan Vite
- Styling: CSS Modules
- Manajemen State: useState

- Alasan Pemisahan Komponen
    Aplikasi dibagi menjadi beberapa komponen dengan alasan berikut:

    > App.jsx — Komponen utama yang menyimpan seluruh state (students, searchQuery, filterJurusan, filterKelas, selectedStudent) agar data mengalir satu arah (one-way data flow) ke komponen anak melalui props.
    > WeatherCard.jsx — Dipisahkan karena card cuaca adalah unit visual yang berdiri sendiri dan reusable. Komponen ini menerima props data cuaca dan menangani toggle satuan suhu (Celsius/Fahrenheit) secara mandiri menggunakan useState.
    > WeatherDetails.jsx — Dipisahkan karena memiliki tanggung jawab tunggal (single responsibility): menampilkan informasi detail cuaca seperti kelembaban, kecepatan angin, dan UV index.
    > Forecast.jsx — Dipisahkan agar logika render prakiraan 5 hari tidak mencemari komponen induk. Komponen ini menerima props array forecast dan me-render setiap item secara independen.
    > Header.jsx — Dipisahkan karena merupakan elemen presentasi statis yang hanya bertanggung jawab menampilkan nama kota dan tanggal, sehingga tidak perlu dicampur dengan logika state di App.jsx.


    > Struktur Folder src/components:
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

2. Strategi Prompting

Saya menggunakan Claude untuk membantu saya dalam membuat promt, yang mana promt tersebut akan saya gunakan untuk membuat web menggunakan opencode. Saya hanya mengirim 1 promt di opencode untuk membuat web ini.

- Prompt 1:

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

- Hasil Evaluasi Prompt:

AI langsung mengirim kode yang benar saat saya memasukan promtnya

3. Log Problem Solving

Tidak ada yang error.
