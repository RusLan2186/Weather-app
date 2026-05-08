<template>
  <div class="lang-switcher">
    <button
      :class="['lang-btn', { active: currentLang === 'uk' }]"
      @click="setLang('uk')"
    >
      UA
    </button>
    <span class="lang-divider">|</span>
    <button
      :class="['lang-btn', { active: currentLang === 'en' }]"
      @click="setLang('en')"
    >
      EN
    </button>
  </div>
</template>

<script setup>
import { useI18n } from '../composables/useI18n.js'
const { currentLang, setLang } = useI18n()
</script>

<style scoped>
.lang-switcher {
  display: flex;
  align-items: center;
  gap: 4px;
}

.lang-btn {
  background: none;
  border: none;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  color: #aaa;
  padding: 4px 6px;
  border-radius: 4px;
  transition: all 0.2s;
}

.lang-btn:hover { color: #333; }

.lang-btn.active {
  color: #4a90e2;
}

.lang-divider {
  color: #ddd;
  font-size: 12px;
}
</style>