<script setup>
import { ref, watch, onMounted } from "vue";
import CityAutocomplete from "./CityAutocomplete.vue";
import WeatherCard from "./WeatherCard.vue";
import WeatherChart from "./WeatherChart.vue";
import ModalConfirm from "./ModalConfirm.vue";
import { fetchForecast } from "../api/weather.js";
import { useI18n } from "../composables/useI18n.js";

const props = defineProps({
  initialCity: { type: Object, default: null },
  lang: { type: String, default: "uk" },
});

const emit = defineEmits(["remove"]);
const { t } = useI18n();

const cityInput = ref("");
const weatherData = ref(null);
const loading = ref(false);
const mode = ref("today");
const showModal = ref(false);
const selectedCity = ref(null);

onMounted(async () => {
  if (props.initialCity) {
    await loadWeather(props.initialCity);
  }
});

watch(
  () => props.lang,
  async () => {
    if (selectedCity.value) {
      await loadWeather(selectedCity.value);
    }
  },
);

async function loadWeather(city) {
  selectedCity.value = city;
  cityInput.value = city.label;
  loading.value = true;
  try {
    weatherData.value = await fetchForecast(city.lat, city.lon, props.lang);
  } catch (e) {
    console.error(e);
  } finally {
    loading.value = false;
  }
}

async function onCitySelect(city) {
  await loadWeather(city);
}

function onConfirmRemove() {
  showModal.value = false;
  emit("remove");
}
</script>

<template>
  <div class="weather-block">
    <div class="weather-block__header">
      <CityAutocomplete
        v-model="cityInput"
        :placeholder="t.searchPlaceholder"
        :lang="lang"
        @select="onCitySelect"
      />
      <button class="weather-block__remove" @click="showModal = true">✕</button>
    </div>

    <div v-if="loading" class="weather-block__loader">
      <div class="loader-spinner"></div>
      <span>{{ t.loading }}</span>
    </div>

    <div v-else-if="!weatherData" class="weather-block__empty">
      {{ t.noData }}
    </div>

    <template v-else>
      <div class="weather-block__tabs">
        <button
          :class="['tab', { active: mode === 'today' }]"
          @click="mode = 'today'"
        >
          {{ t.today }}
        </button>
        <button
          :class="['tab', { active: mode === 'week' }]"
          @click="mode = 'week'"
        >
          {{ t.fiveDays }}
        </button>
      </div>

      <WeatherCard
        :rawList="weatherData.list"
        :cityName="weatherData.city.name"
        :mode="mode"
        :cityData="selectedCity"
      />

      <WeatherChart :rawList="weatherData.list" :mode="mode" :lang="lang" />
    </template>

    <ModalConfirm
      v-if="showModal"
      :title="t.deleteBlock"
      :message="`${t.deleteBlockMsg} ${weatherData?.city?.name || ''}?`"
      :confirmText="t.delete"
      :cancelText="t.cancel"
      @confirm="onConfirmRemove"
      @cancel="showModal = false"
    />
  </div>
</template>

<style scoped>
.weather-block {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  min-height: 200px;
}

.weather-block__header {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 16px;
}

.weather-block__remove {
  background: none;
  border: 1px solid #ddd;
  border-radius: 8px;
  width: 36px;
  height: 36px;
  cursor: pointer;
  font-size: 16px;
  color: #999;
  flex-shrink: 0;
  transition: all 0.2s;
}

.weather-block__remove:hover {
  background: #fee;
  border-color: #f88;
  color: #e44;
}

.weather-block__loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 40px;
  color: #aaa;
}

.loader-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #e0e0e0;
  border-top-color: #4a90e2;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.weather-block__empty {
  text-align: center;
  padding: 40px;
  color: #aaa;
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
</style>
