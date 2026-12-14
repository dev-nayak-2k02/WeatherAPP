let humidity = document.querySelector(".humid");
let pressure = document.querySelector(".pr");
let windSpeed = document.querySelector(".ws");
let feelsLike = document.querySelector(".fl");
let inputCityName = document.querySelector("#cityInput");
let citynm = document.querySelector(".city");
let btn = document.querySelector(".btn");
let form = document.querySelector("form");

let apiKey = `3e0c35ed5b1f70a0011794981607c4e5`;

async function showData(city) {
  const cityName = city;
  const getURL = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;
  const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en`;

  try {
    const response = await fetch(getURL);
    const geoResponse = await fetch(geoURL);
    const data = await response.json();
    const geoData = await geoResponse.json();
    if (response.ok) {
      humidity.textContent = `${data.main.humidity}`;
      windSpeed.textContent = `${Math.floor(data.wind.speed)}Km/h`;
      feelsLike.textContent = `${Math.floor(data.main.feels_like)}°C`;
      pressure.textContent = `${Math.floor(data.main.pressure)}`;
      citynm.textContent = `${city}`;
      document.querySelector(".all").textContent =
        `${geoData.results[0].admin1, geoData.results[0].country}`;
      console.log(geoData);
    } else {
      reject(new Error(`HTTP Error: ${response.status}`));
    }
  } catch (error) {
    alert(error);
  }
}

// document.querySelector("form").addEventListener('submit', (event)=>{
//     event.preventDefault();
//     console.log(inputCityName.value)
//     showData('sambalpur');
//     document.querySelector("form").reset();
// })

form.addEventListener("submit", (event) => {
  event.preventDefault();
  showData(inputCityName.value);
  form.reset();
});
