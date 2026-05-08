<template>
  <div class="weather-card">
    <template v-if="mode === 'today'">
      <div class="weather-card__current" v-if="todayList.length">
        <div class="weather-card__top">
          <div>
            <div class="weather-card__city">{{ cityName }}</div>
            <div class="weather-card__date">
              {{ formatDate(todayList[0].dt_txt, currentLang) }}
            </div>
          </div>

          <div class="weather-card__top-right">
            <button
              v-if="!hideFavoriteBtn"
              class="favorite-btn"
              :class="{ active: isFavorite(cityData?.name || cityName) }"
              @click="onToggleFavorite"
              :title="
                isFavorite(cityData?.name || cityName)
                  ? t.removeFromFavorites
                  : t.addToFavorites
              "
            >
              ★
            </button>
            <img
              :src="getIconUrl(todayList[0].weather[0].icon)"
              :alt="todayList[0].weather[0].description"
              class="weather-card__icon"
            />
          </div>
        </div>

        <div class="weather-card__temp">
          {{ Math.round(todayList[0].main.temp) }}°C
        </div>
        <div class="weather-card__desc">
          {{ todayList[0].weather[0].description }}
        </div>
        <div class="weather-card__details">
          <div class="detail">
            <span class="detail__label">{{ t.feelsLike }}</span>
            <span class="detail__value"
              >{{ Math.round(todayList[0].main.feels_like) }}°C</span
            >
          </div>
          <div class="detail">
            <span class="detail__label">{{ t.humidity }}</span>
            <span class="detail__value">{{ todayList[0].main.humidity }}%</span>
          </div>
          <div class="detail">
            <span class="detail__label">{{ t.wind }}</span>
            <span class="detail__value">{{ todayList[0].wind.speed }} м/с</span>
          </div>
          <div class="detail">
            <span class="detail__label">{{ t.pressure }}</span>
            <span class="detail__value"
              >{{ Math.round(todayList[0].main.pressure * 0.750064) }} мм</span
            >
          </div>
        </div>
      </div>
      <div v-else class="weather-card__empty">{{ t.noTodayData }}</div>
    </template>

    <template v-else>
      <div class="weather-card__city">{{ cityName }}</div>
      <div class="weather-card__week">
        <div
          v-for="day in weekList"
          :key="day.dt_txt"
          class="weather-card__day"
        >
          <div class="day__date">{{ formatDate(day.dt_txt, currentLang) }}</div>
          <img :src="getIconUrl(day.weather[0].icon)" class="day__icon" />
          <div class="day__temp">
            {{ getDailyAvgTemp(rawList, day.dt_txt.slice(0, 10)) }}°C
          </div>
          <div class="day__desc">{{ day.weather[0].description }}</div>
        </div>
      </div>
    </template>

    <ModalConfirm
      v-if="limitModal"
      :title="t.favoritesLimitTitle"
      :message="limitMessage"
      :confirmText="t.ok"
      cancelText=""
      @confirm="limitModal = false"
      @cancel="limitModal = false"
    />
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import {
  getTodayForecast,
  getWeekForecast,
  getDailyAvgTemp,
  formatDate,
  getIconUrl,
} from "../utils/weather.js";
import { useFavorites } from "../composables/useFavorites.js";
import { useI18n } from "../composables/useI18n.js";
import ModalConfirm from "./ModalConfirm.vue";

const props = defineProps({
  rawList: { type: Array, required: true },
  cityName: { type: String, default: "" },
  mode: { type: String, default: "today" },
  hideFavoriteBtn: { type: Boolean, default: false },
  cityData: { type: Object, default: null },
});

const { isFavorite, toggleFavorite } = useFavorites();
const { t, currentLang } = useI18n();

const limitModal = ref(false);
const limitMessage = ref("");

const todayList = computed(() => getTodayForecast(props.rawList));
const weekList = computed(() => getWeekForecast(props.rawList));

function onToggleFavorite() {
  if (!props.cityData) return;
  const result = toggleFavorite(props.cityData);

  if (!result.success && result.added) {
    limitMessage.value = result.error;
    limitModal.value = true;
  }
}
</script>

<style scoped>
.weather-card__top-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.favorite-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #ddd;
  transition:
    color 0.2s,
    transform 0.2s;
  line-height: 1;
}

.favorite-btn:hover {
  color: #f5a623;
  transform: scale(1.2);
}

.favorite-btn.active {
  color: #f5a623;
}

.weather-card {
  padding: 8px 0;
}
.weather-card__top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}
.weather-card__city {
  font-size: 20px;
  font-weight: 600;
  color: #222;
}
.weather-card__date {
  font-size: 13px;
  color: #888;
  margin-top: 2px;
}
.weather-card__icon {
  width: 64px;
  height: 64px;
}
.weather-card__temp {
  font-size: 48px;
  font-weight: 700;
  color: #222;
  line-height: 1;
  margin-bottom: 4px;
}
.weather-card__desc {
  font-size: 15px;
  color: #555;
  text-transform: capitalize;
  margin-bottom: 16px;
}
.weather-card__details {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  background: #f8f9fa;
  border-radius: 12px;
  padding: 12px;
}
.detail {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.detail__label {
  font-size: 11px;
  color: #aaa;
  text-transform: uppercase;
}
.detail__value {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}
.weather-card__week {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 12px;
}
.weather-card__day {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  background: #f8f9fa;
  border-radius: 10px;
}
.day__date {
  font-size: 13px;
  color: #555;
  width: 100px;
  flex-shrink: 0;
}
.day__icon {
  width: 36px;
  height: 36px;
}
.day__temp {
  font-size: 16px;
  font-weight: 600;
  margin-left: auto;
}
.day__desc {
  font-size: 12px;
  color: #888;
  width: 100px;
  text-align: right;
  text-transform: capitalize;
}
.weather-card__empty {
  text-align: center;
  padding: 40px;
  color: #aaa;
}
</style>
