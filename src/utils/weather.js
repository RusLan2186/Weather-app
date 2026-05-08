export function getTodayForecast(list) {
  const today = new Date().toISOString().slice(0, 10);
  return list.filter((item) => item.dt_txt.startsWith(today));
}

export function getWeekForecast(list) {
  const seen = new Set();
  return list.filter((item) => {
    const day = item.dt_txt.slice(0, 10);

    if (seen.has(day)) return false;
    seen.add(day);
    return true;
  });
}

export function getDailyAvgTemp(list, dateStr) {
  const dayItems = list.filter((i) => i.dt_txt.startsWith(dateStr));
  if (!dayItems.length) return 0;
  const sum = dayItems.reduce((acc, i) => acc + i.main.temp, 0);
  return Math.round(sum / dayItems.length);
}

export function formatDate(dtTxt, lang = "uk") {
  const date = new Date(dtTxt);
  const locale = lang === "en" ? "en-US" : "uk-UA";

  return date.toLocaleDateString(locale, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function formatTime(dtTxt) {
  return dtTxt.slice(11, 16);
}

export function getIconUrl(iconCode) {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}
