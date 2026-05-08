import { ref } from 'vue'
import { fetchCityByIP } from '../api/weather.js'

export function useGeolocation() {
  const userCity = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function detectCity() {
    loading.value = true
    error.value = null
    try {
      userCity.value = await fetchCityByIP()
    } catch (e) {
      error.value = 'Не удалось определить город'
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  return { userCity, loading, error, detectCity }
}