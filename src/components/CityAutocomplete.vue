<template>
  <div class="autocomplete">
    <input
      type="text"
      :value="modelValue"
      :placeholder="placeholder"
      @input="onInput"
      @focus="showDropdown = true"
      @blur="onBlur"
      class="autocomplete__input"
    />

    <ul
      v-if="showDropdown && suggestions.length"
      class="autocomplete__dropdown"
    >
      <li
        v-for="city in suggestions"
        :key="city.lat + city.lon"
        @mousedown="selectCity(city)"
        class="autocomplete__item"
      >
        {{ city.label }}
      </li>
    </ul>

    <div v-if="loading" class="autocomplete__loader">Пошук...</div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { fetchCitySuggestions } from "../api/weather.js";

const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
  placeholder: {
    type: String,
    default: "Введіть місто...",
  },
  lang: {
    type: String,
    default: "uk",
  },
});

const emit = defineEmits(["update:modelValue", "select"]);

const suggestions = ref([]);
const showDropdown = ref(false);
const loading = ref(false);

let debounceTimer = null;

async function onInput(event) {
  const value = event.target.value;

  emit("update:modelValue", value);

  if (value.length < 2) {
    suggestions.value = [];
    return;
  }

  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(async () => {
    loading.value = true;
    try {
      suggestions.value = await fetchCitySuggestions(value, props.lang);
    } catch (e) {
      console.error(e);
    } finally {
      loading.value = false;
    }
  }, 400);
}

function selectCity(city) {
  emit("update:modelValue", city.label);
  emit("select", city);
  suggestions.value = [];
  showDropdown.value = false;
}

function onBlur() {
  setTimeout(() => {
    showDropdown.value = false;
  }, 200);
}
</script>

<style scoped>
.autocomplete {
  position: relative;
  width: 100%;
}

.autocomplete__input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.autocomplete__input:focus {
  border-color: #4a90e2;
}

.autocomplete__dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  list-style: none;
  z-index: 100;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.autocomplete__item {
  padding: 10px 14px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.15s;
}

.autocomplete__item:hover {
  background: #f0f4ff;
}

.autocomplete__loader {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  padding: 10px 14px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  color: #999;
}
</style>
