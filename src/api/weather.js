import axios from "axios";

const API_KEY = "46f9bafb409a732081257bc528b93b79";
const BASE_URL = "https://api.openweathermap.org";

export async function fetchCitySuggestions(query, lang = "en") {
  const response = await axios.get(`${BASE_URL}/geo/1.0/direct`, {
    params: {
      q: query,
      limit: 5,
      appid: API_KEY,
      lang,
    },
  });

  return response.data.map((city) => ({
    name: city.name,
    country: city.country,
    state: city.state || "",
    lat: city.lat,
    lon: city.lon,
    label: `${city.name}${city.state ? ", " + city.state : ""}, ${city.country}`,
  }));
}

export async function fetchForecast(lat, lon, lang = "en") {
  const response = await axios.get(`${BASE_URL}/data/2.5/forecast`, {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: "metric",
      lang,
    },
  });

  return response.data;
}

export async function fetchCityByIP() {
  const response = await axios.get("http://ip-api.com/json");
  const { city, lat, lon, countryCode } = response.data;

  return {
    name: city,
    country: countryCode,
    lat,
    lon,
    label: `${city}, ${countryCode}`,
  };
}
