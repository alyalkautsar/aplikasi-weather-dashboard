# AGENTS.md

## Project: Weather Dashboard (React + Vite)

This is a new project scaffolded from `prd.md`. No code exists yet — follow the spec exactly.

## Start Command
```
npm create vite@latest . -- --template react
npm install
npm run dev
```

## Key Constraints (from prd.md)

- **React + Vite** with CSS Modules per component (`.module.css`)
- **State**: `useState` only (no Redux/Zustand/etc.)
- **No inline styles** — all styling via CSS Modules
- **No external icon libraries** — use emoji/unicode (☀️ ⛅ 🌧️ etc.)
- **Dark theme** with glassmorphism (`backdrop-filter: blur`)
- **Data**: hardcoded in `src/data/weatherData.js` (Bandung, 22°C, berawan)
- **Features**: temperature unit toggle (Celsius/Fahrenheit), 5-day forecast

## Component Structure
```
src/
├── components/
│   ├── Header/
│   ├── WeatherCard/
│   ├── WeatherDetails/
│   └── Forecast/
├── data/weatherData.js
├── App.jsx + App.module.css
└── main.jsx
```

## Verification
```
npm run dev
```
