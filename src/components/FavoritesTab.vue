<template>
  <div class="favorites">
    <div v-if="favorites.length === 0" class="favorites__empty">
      {{ t.favoritesEmpty }}
    </div>

    <div class="favorites__grid" v-else>
      <div v-for="city in favorites" :key="city.name" class="favorites__block">
        <div class="favorites__block-header">
          <span class="favorites__city-name">{{ city.label }}</span>
          <button class="favorites__remove" @click="removeFavorite(city.name)">
            ✕
          </button>
        </div>

        <div class="weather-block__tabs">
          <button
            :class="['tab', { active: modes[city.name] !== 'week' }]"
            @click="setMode(city.name, 'today')"
          >
            {{ t.today }}
          </button>
          <button
            :class="['tab', { active: modes[city.name] === 'week' }]"
            @click="setMode(city.name, 'week')"
          >
            {{ t.fiveDays }}
          </button>
        </div>

        <div v-if="loadingMap[city.name]" class="favorites__loader">
          <div class="loader-spinner"></div>
        </div>

        <template v-else-if="weatherMap[city.name]">
          <WeatherCard
            :rawList="weatherMap[city.name].list"
            :cityName="weatherMap[city.name].city.name"
            :mode="modes[city.name] || 'today'"
            :hideFavoriteBtn="true"
          />
          <WeatherChart
            :rawList="weatherMap[city.name].list"
            :mode="modes[city.name] || 'today'"
            :lang="lang"
          />
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
import { useFavorites } from "../composables/useFavorites.js";
import { fetchForecast } from "../api/weather.js";
import { useI18n } from "../composables/useI18n.js";
import WeatherCard from "./WeatherCard.vue";
import WeatherChart from "./WeatherChart.vue";

const props = defineProps({
  lang: { type: String, default: "uk" },
});

const { favorites, removeFavorite } = useFavorites();
const { t } = useI18n();

const weatherMap = ref({});
const loadingMap = ref({});
const modes = ref({});

function setMode(cityName, mode) {
  modes.value[cityName] = mode;
}

async function loadWeather(city) {
  loadingMap.value[city.name] = true;
  try {
    weatherMap.value[city.name] = await fetchForecast(
      city.lat,
      city.lon,
      props.lang,
    );
  } catch (e) {
    console.error(e);
  } finally {
    loadingMap.value[city.name] = false;
  }
}

onMounted(() => {
  favorites.value.forEach((city) => loadWeather(city));
});

watch(
  favorites,
  (newVal) => {
    newVal.forEach((city) => {
      if (!weatherMap.value[city.name]) {
        loadWeather(city);
      }
    });
  },
  { deep: true },
);

watch(
  () => props.lang,
  () => {
    favorites.value.forEach((city) => loadWeather(city));
  },
);
</script>

<style scoped>
.favorites__empty {
  text-align: center;
  padding: 60px 20px;
  color: #aaa;
  font-size: 15px;
}

.favorites__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 20px;
}

.favorites__block {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  /* Золотая рамка — визуально отличает избранное */
  border: 2px solid #f5a623;
}

.favorites__block-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.favorites__city-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.favorites__remove {
  background: none;
  border: 1px solid #ddd;
  border-radius: 8px;
  width: 32px;
  height: 32px;
  cursor: pointer;
  color: #999;
  transition: all 0.2s;
}

.favorites__remove:hover {
  background: #fee;
  border-color: #f88;
  color: #e44;
}

.favorites__loader {
  display: flex;
  justify-content: center;
  padding: 40px;
}

.loader-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #e0e0e0;
  border-top-color: #4a90e2;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.weather-block__tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.tab {
  padding: 6px 16px;
  border: 1px solid #ddd;
  border-radius: 20px;
  background: none;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.2s;
}

.tab.active {
  background: #4a90e2;
  border-color: #4a90e2;
  color: white;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
