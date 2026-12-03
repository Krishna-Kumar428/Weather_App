const demo = document.getElementById("demo");
const pera = document.getElementById("pera");
// demo.textContent = "hello Krishna";
demo.style.fontSize = "30px";

const API_key = "https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=feeb3593c08477424a9dd1c47b16d373";

const Weather = async () =>{
    console.log("fatching Data....")
    let response = await fetch(API_key);
    // console.log(response); 

    let data = await response.json();
    console.log(data);
    console.log("Wind Speed => ",data.wind.speed);
    console.log("Tempratur => ",data.main.temp)

    // document.writeln("Wind Speed => ",data.wind.speed);
    pera.textContent = `Tempratur : ${data.main.temp}`;
}
Weather();