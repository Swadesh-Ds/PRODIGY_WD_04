const apiKey = "0d91016529d6e1f115a43a31d1829dcb";

const cityInput =
document.getElementById("cityInput");

const searchBtn =
document.getElementById("searchBtn");

const locationBtn =
document.getElementById("locationBtn");

async function getWeather(city){

const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

const response =
await fetch(url);

const data =
await response.json();

displayWeather(data);

getForecast(city);
}

function displayWeather(data){

document.getElementById("cityName")
.innerText = data.name;

document.getElementById("temp")
.innerText =
`${Math.round(data.main.temp)}°C`;

document.getElementById("condition")
.innerText =
data.weather[0].description;

document.getElementById("humidity")
.innerText =
`${data.main.humidity}%`;

document.getElementById("wind")
.innerText =
`${data.wind.speed} km/h`;

document.getElementById("weatherIcon")
.src =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

async function getForecast(city){

const url =
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

const response =
await fetch(url);

const data =
await response.json();

const forecast =
document.getElementById("forecast");

forecast.innerHTML="";

for(let i=0;i<data.list.length;i+=8){

const day = data.list[i];

forecast.innerHTML += `

<div class="forecast-card">

<p>
${new Date(day.dt_txt)
.toLocaleDateString()}
</p>

<img src=
"https://openweathermap.org/img/wn/${day.weather[0].icon}.png">

<h4>
${Math.round(day.main.temp)}°C
</h4>

</div>
`;
}
}

searchBtn.addEventListener("click",()=>{

getWeather(cityInput.value);

});

locationBtn.addEventListener("click",()=>{

navigator.geolocation.getCurrentPosition(
async(position)=>{

const lat =
position.coords.latitude;

const lon =
position.coords.longitude;

const url =
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

const response =
await fetch(url);

const data =
await response.json();

displayWeather(data);

getForecast(data.name);

});
});

document
.getElementById("themeBtn")
.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});