// const inputcity = document.querySelector(".input-city");
// const search_btn = document.querySelector(".search-btn");
// const API_key = 'feeb3593c08477424a9dd1c47b16d373';

// const notfoundSection = document.querySelector(".not-found-section");
// const searchCitySection = document.querySelector(".search-city-section");
// const weatherinfo = document.querySelector(".weather-info");

// search_btn.addEventListener('click', () => {
//     if(inputcity.value.trim() != ''){
//         // console.log(inputcity.value);
//         Updateweatherinfo(inputcity.value)
//         inputcity.value = '';
//         inputcity.blur();
//     }
// })

// inputcity.addEventListener('keydown',(event) => {
//     if(event.key === 'Enter' && inputcity.value.trim() != ''){
//         // console.log(inputcity.value);
//         Updateweatherinfo(inputcity.value)
//         inputcity.value = '';
//         inputcity.blur();
//     }
// })

//  async function getFfatchData(endPoint,city) {
//     const API_url = 'https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${API_key}&units=metric';

//     const response = await fetch(API_url);
//     return response.json()
// }

// //create Updateweathrinfo Function
// async function Updateweatherinfo(city){
//     const weatherData = await getFfatchData('weather',city);
//     if(weatherData.cod != 200){
//         showDisplaySection(notfoundSection);
//     }
//     // console.log(weatherData);

//     showDisplaySection(weatherinfo);
// }

// async function showDisplaySection(section) {
//     [notfoundSection,searchCitySection,weatherinfo]
//        .forEach(section => section.style.display = 'none')

//     section.style.display = 'flex';
// }

const inputcity = document.querySelector(".input-city");
const search_btn = document.querySelector(".search-btn");

const notfoundSection = document.querySelector(".not-found-section");
const searchCitySection = document.querySelector(".search-city-section");
const weatherinfo = document.querySelector(".weather-info");

const API_key = "feeb3593c08477424a9dd1c47b16d373";

// Search Button Click
search_btn.addEventListener("click", () => {
    const city = inputcity.value.trim();

    if (city !== "") {
        Updateweatherinfo(city);
        inputcity.value = "";
        inputcity.blur();
    }
});

// Enter Key Press
inputcity.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        const city = inputcity.value.trim();

        if (city !== "") {
            Updateweatherinfo(city);
            inputcity.value = "";
            inputcity.blur();
        }
    }
});

// Fetch Weather Data
async function getFetchData(endPoint, city) {
    const API_url =
        `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${API_key}&units=metric`;

    const response = await fetch(API_url);
    return response.json();
}

// Update Weather Info
async function Updateweatherinfo(city) {
    const weatherData = await getFetchData("weather", city);

    if (weatherData.cod != 200) {
        showDisplaySection(notfoundSection);
        return;
    }

    console.log(weatherData);

    // Example: Location Name Update
    document.querySelector(".location h4").textContent =
        weatherData.name;

    // Temperature Update
    document.querySelector(".weathr-summary-contener h1").textContent =
        `${Math.round(weatherData.main.temp)} °C`;

     // Example: Date Update
    document.querySelector(".date").textContent =
        new Date(weatherData.dt * 1000).toDateString();

    // Weather Condition Update
    document.querySelector(".weathr-summary-contener h3").textContent =
        weatherData.weather[0].main;

    // Humidity Update
    document.querySelectorAll(".humidity-wind h5")[1].textContent =
        `${weatherData.main.humidity}%`;

    // Wind Speed Update
    document.querySelectorAll(".humidity-wind h5")[3].textContent =
        `${weatherData.wind.speed} M/s`;

    showDisplaySection(weatherinfo);
}

// Show Only One Section
function showDisplaySection(section) {
    [notfoundSection, searchCitySection, weatherinfo].forEach(
        (sec) => (sec.style.display = "none")
    );

    section.style.display = "";
}