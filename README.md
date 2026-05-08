# ⛅ Weather App

A weather widget built with Vue 3 supporting multiple cities, 5-day forecast, temperature charts, and favorites.

## Features

- City search with autocomplete (OpenWeatherMap Geocoding API)
- Current weather: temperature, feels like, humidity, wind, pressure
- Hourly forecast for today and 5-day forecast
- Temperature chart (Chart.js)
- Up to 5 weather blocks simultaneously
- Favorite cities (up to 5, persisted in localStorage)
- Auto-detect city by IP on first load
- UI language switcher: UA / EN

## Tech Stack

| Technology | Version |
| ---------- | ------- |
| Vue        | 3       |
| Vite       | 8       |
| Chart.js   | 4       |
| Axios      | 1       |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure


## API

Uses [OpenWeatherMap API](https://openweathermap.org/api):

- `GET /geo/1.0/direct` — city autocomplete
- `GET /data/2.5/forecast` — weather forecast (every 3 hours, 5 days)

IP geolocation: [ip-api.com](http://ip-api.com)


