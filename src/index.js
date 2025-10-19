const API_KEY = "U49WYZ5B9P6N3ER82KFQ65HP5"; // your real key

function processWeatherData(data) {
  return {
    location: data.resolvedAddress,
    temp: data.days[0].temp,
    conditions: data.days[0].conditions,
    humidity: data.days[0].humidity,
    wind: data.days[0].windspeed,
  };
}

async function getWeather(city) {
  const response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=metric&key=${API_KEY}&contentType=json`
  );
  const data = await response.json();
  return processWeatherData(data);
}

const skeletonEl = document.getElementById("skeleton");
const weatherEl = document.getElementById("weather");

function renderWeather(data) {
  weatherEl.innerHTML = `
    <h2>${data.location}</h2>
    <p>Temperature: ${data.temp}°C</p>
    <p>Conditions: ${data.conditions}</p>
    <p>Humidity: ${data.humidity}%</p>
    <p>Wind Speed: ${data.wind} km/h</p>
  `;
}

// ✅ Proper wrapper with skeleton
async function fetchWeather(city) {
  skeletonEl.classList.remove("hidden");
  weatherEl.classList.remove("show");
  weatherEl.classList.add("hidden");

  const weather = await getWeather(city);

  skeletonEl.classList.add("hidden");
  weatherEl.classList.remove("hidden");
  weatherEl.classList.add("show");

  renderWeather(weather);
}


document.getElementById("weather-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = document.getElementById("city-input").value.trim();
  if (!city) return;
  fetchWeather(city); // ✅ now using skeleton-enabled version
});
