const API_KEY = "1a3f3a03f1fdf18ba87096b3479542bb";
let units = "metric";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const unitBtn = document.getElementById("unitBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");
const forecastContainer = document.getElementById("forecastContainer");

searchBtn.addEventListener("click", () => {
    if (cityInput.value) getWeather(cityInput.value);
});

unitBtn.addEventListener("click", () => {
    units = units === "metric" ? "imperial" : "metric";
    if (cityName.textContent !== "--") {
        getWeather(cityName.textContent);
    }
});

async function getWeather(city) {
    try {
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=${units}&appid=${API_KEY}`
        );
        const data = await res.json();

        if (data.cod !== "200") {
            alert("City not found");
            return;
        }

        updateCurrentWeather(data);
        updateForecast(data);
    } catch (error) {
        alert("Error fetching weather data");
    }
}

function updateCurrentWeather(data) {
    const current = data.list[0];
    cityName.textContent = data.city.name;
    temperature.textContent = `${Math.round(current.main.temp)}°${units === "metric" ? "C" : "F"}`;
    description.textContent = current.weather[0].description;
    humidity.textContent = `Humidity: ${current.main.humidity}%`;
    wind.textContent = `Wind: ${current.wind.speed} ${units === "metric" ? "m/s" : "mph"}`;
    weatherIcon.src = `https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`;
}

function updateForecast(data) {
    forecastContainer.innerHTML = "";

    const daily = data.list.filter(item => item.dt_txt.includes("12:00:00"));

    daily.slice(0, 5).forEach(day => {
        const card = document.createElement("div");
        card.className = "forecast-card";

        const date = new Date(day.dt_txt).toLocaleDateString("en-US", {
            weekday: "short"
        });

        card.innerHTML = `
            <h4>${date}</h4>
            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
            <p>${Math.round(day.main.temp)}°</p>
            <p>${day.weather[0].main}</p>
        `;

        forecastContainer.appendChild(card);
    });
}
