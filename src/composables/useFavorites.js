import { ref } from "vue";

const STORAGE_KEY = "weather-app:favorites";
const FAVORITES_LIMIT = 5;

const favorites = ref(loadFavorites());

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites.value));
}

function isFavorite(cityName) {
  const normalized = String(cityName || "")
    .trim()
    .toLowerCase();
  if (!normalized) return false;

  return favorites.value.some(
    (city) =>
      String(city?.name || "")
        .trim()
        .toLowerCase() === normalized,
  );
}

function removeFavorite(cityName) {
  const normalized = String(cityName || "")
    .trim()
    .toLowerCase();
  const before = favorites.value.length;

  favorites.value = favorites.value.filter(
    (city) =>
      String(city?.name || "")
        .trim()
        .toLowerCase() !== normalized,
  );

  if (favorites.value.length !== before) {
    saveFavorites();
  }

  return {
    success: true,
    added: false,
  };
}

function toggleFavorite(cityData) {
  const name = String(cityData?.name || "").trim();
  if (!name) {
    return {
      success: false,
      added: true,
      error: "Некоректні дані міста",
    };
  }

  if (isFavorite(name)) {
    return removeFavorite(name);
  }

  if (favorites.value.length >= FAVORITES_LIMIT) {
    return {
      success: false,
      added: true,
      error: `Можна додати не більше ${FAVORITES_LIMIT} міст в обране`,
    };
  }

  favorites.value.push({
    name,
    label: String(cityData?.label || name).trim(),
    lat: Number(cityData?.lat),
    lon: Number(cityData?.lon),
  });
  saveFavorites();

  return {
    success: true,
    added: true,
  };
}

export function useFavorites() {
  return {
    favorites,
    isFavorite,
    removeFavorite,
    toggleFavorite,
  };
}
