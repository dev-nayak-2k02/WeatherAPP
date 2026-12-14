let humidity = document.querySelector(".humid");
let pressure = document.querySelector(".pr");
let windSpeed = document.querySelector(".ws")
let feelsLike = document.querySelector('.fl');
let inputCityName = document.querySelector("#cityInput");
let btn = document.querySelector(".btn")


let apiKey = `3e0c35ed5b1f70a0011794981607c4e5`;



let urlSender = new Promise(async (resolve, reject) => {
  const cityName = 'talcher'
  const getURL = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(getURL);
    const data = await response.json();
    if(response.ok){
      resolve(data)
    } else{
      reject(new Error(`HTTP Error: ${response.status}`))
    }
  } catch (error) {}
});

async function showData() {
  let val = await urlSender;
  return val;
}

showData()
  .then((data) => {
    humidity.textContent = `${data.main.humidity}`;
    windSpeed.textContent = `${Math.floor(data.wind.speed)}Km/h`;
    feelsLike.textContent = `${Math.floor(data.main.feels_like)}°C`;
    pressure.textContent = `${Math.floor(data.main.pressure)}`
  })
  .catch((error) => console.log(error));
