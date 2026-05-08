<template>
  <div class="weather-chart">

    <canvas ref="canvasRef"></canvas>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted, computed } from "vue";
import { Chart, registerables } from "chart.js";
import {
  getTodayForecast,
  getWeekForecast,
  getDailyAvgTemp,
  formatTime,
  formatDate,
} from "../utils/weather.js";
import { useI18n } from "../composables/useI18n.js";


Chart.register(...registerables);

const props = defineProps({
  rawList: {
    type: Array,
    required: true,
  },
  mode: {
    type: String,
    default: "today", 
  },
  lang: {
    type: String,
    default: "uk",
  },
});

const { t } = useI18n();

const canvasRef = ref(null); 
let chartInstance = null; 


const chartData = computed(() => {
  if (props.mode === "today") {

    const list = getTodayForecast(props.rawList);
    return {
      labels: list.map((i) => formatTime(i.dt_txt)),
      temps: list.map((i) => Math.round(i.main.temp)),
      label: t.value.hourlyTemp,
    };
  } else {

    const week = getWeekForecast(props.rawList);
    return {
      labels: week.map((i) => formatDate(i.dt_txt, props.lang)),
      temps: week.map((i) =>
        getDailyAvgTemp(props.rawList, i.dt_txt.slice(0, 10)),
      ),
      label: t.value.dailyTemp,
    };
  }
});

function createChart() {

  if (chartInstance) {
    chartInstance.destroy();
  }

  const ctx = canvasRef.value.getContext("2d");

  chartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: chartData.value.labels,
      datasets: [
        {
          label: chartData.value.label,
          data: chartData.value.temps,
          borderColor: "#4a90e2",
          backgroundColor: "rgba(74, 144, 226, 0.1)",
          borderWidth: 2,
          pointBackgroundColor: "#4a90e2",
          pointRadius: 5,
          pointHoverRadius: 7,
          fill: true, 
          tension: 0.4, 
        },
      ],
    },
    options: {
      responsive: true, 
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }, 
        tooltip: {
          callbacks: {
        
            label: (context) => ` ${context.parsed.y}°C`,
          },
        },
      },
      scales: {
        y: {
          ticks: {
            callback: (value) => `${value}°C`,
          },
          grid: {
            color: "rgba(0,0,0,0.05)",
          },
        },
        x: {
          grid: { display: false },
        },
      },
    },
  });
}


onMounted(() => {
  createChart();
});


watch(
  () => [props.rawList, props.mode, props.lang],
  () => {
    createChart();
  },
  { deep: true }, 
);


onUnmounted(() => {
  if (chartInstance) {
    chartInstance.destroy();
  }
});
</script>

<style scoped>
.weather-chart {
  margin-top: 16px;
  height: 200px; 
  position: relative;
}
</style>
