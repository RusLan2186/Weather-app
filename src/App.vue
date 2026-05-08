<template>
  <div class="app">
    <div class="app__header">
      <h1 class="app__title">⛅ Weather App</h1>
      <LangSwitcher />
    </div>

    <div class="app__tabs">
      <button
        :class="['app__tab', { active: activeTab === 'weather' }]"
        @click="activeTab = 'weather'"
      >
        🌤 {{ t.weather }}
      </button>
      <button
        :class="['app__tab', { active: activeTab === 'favorites' }]"
        @click="activeTab = 'favorites'"
      >
        ★ {{ t.favorites }}
        <span v-if="favorites.length" class="app__tab-badge">
          {{ favorites.length }}
        </span>
      </button>
    </div>

    <div v-show="activeTab === 'weather'">
      <div class="blocks-grid">
        <WeatherBlock
          v-for="block in blocks"
          :key="block.id"
          :initialCity="block.initialCity"
          :lang="currentLang"
          @remove="removeBlock(block.id)"
        />
      </div>

      <button v-if="blocks.length < 5" class="add-block-btn" @click="addBlock">
        {{ t.addCity }}
      </button>
    </div>

    <div v-show="activeTab === 'favorites'">
      <FavoritesTab :lang="currentLang" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import WeatherBlock from "./components/WeatherBlock.vue";
import FavoritesTab from "./components/FavoritesTab.vue";
import LangSwitcher from "./components/LangSwitcher.vue";
import { useFavorites } from "./composables/useFavorites.js";
import { useGeolocation } from "./composables/useGeolocation.js";
import { useI18n } from "./composables/useI18n.js";

const { favorites } = useFavorites();
const { userCity, detectCity } = useGeolocation();
const { t, currentLang } = useI18n();

const activeTab = ref("weather");
const blocks = ref([{ id: 1, initialCity: null }]);

onMounted(async () => {
  await detectCity();
  if (userCity.value) {
    blocks.value[0].initialCity = userCity.value;
  }
});

function addBlock() {
  if (blocks.value.length >= 5) return;
  blocks.value.push({ id: Date.now(), initialCity: null });
}

function removeBlock(id) {
  blocks.value = blocks.value.filter((b) => b.id !== id);
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: sans-serif;
  background: #f0f2f5;
}

.app {
  max-width: 1200px;
  min-width: 360px;
  margin: 0 auto;
  padding: 20px;
}

.app__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
}

.app__title {
  font-weight: 700;
  color: #222;
}

.app__tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  border-bottom: 2px solid #e0e0e0;
}

.app__tab {
  padding: 10px 20px;
  border: none;
  background: none;
  font-size: 15px;
  cursor: pointer;
  color: #888;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 6px;
}

.app__tab:hover {
  color: #333;
}

.app__tab.active {
  color: #4a90e2;
  border-bottom-color: #4a90e2;
  font-weight: 600;
}

.app__tab-badge {
  background: #f5a623;
  color: white;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 10px;
}

.blocks-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.add-block-btn {
  display: block;
  margin: 0 auto;
  padding: 10px 24px;
  background: #4a90e2;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  cursor: pointer;
  transition: background 0.2s;
}

.add-block-btn:hover {
  background: #357abd;
}

@media (max-width: 600px) {
  .app {
    padding: 12px;
  }
  .app__title {
    font-size: 18px;
    text-align: center;
  }
}
</style>
