import { ref, computed } from "vue";
import en from "../i18bn/en.js";
import uk from "../i18bn/uk.js";

const translations = { en, uk };
const savedLang = localStorage.getItem("weather_lang");

const currentLang = ref(
  savedLang === "en" || savedLang === "uk" ? savedLang : "uk",
);

export function useI18n() {
  const t = computed(() => translations[currentLang.value]);

  function setLang(lang) {
    currentLang.value = lang;
    localStorage.setItem("weather_lang", lang);
  }

  return { t, currentLang, setLang };
}
