function GiveTempreture() {
  let city = document.getElementById("city").value;
  var API = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=4b37bcc9f0afc6e48380ef2d3cc1b78b&units=metric`;
  fetch(API)
    .then(function (response) {
      return response.json();

    })
    .then(function (weatherObj) {
      document.getElementById("cityName").textContent = weatherObj.name + ",";
      document.getElementById("countryName").textContent = weatherObj.sys.country;
      document.getElementById("temp").innerHTML = `<h1 class= text-warning fw-bolder fs-6 > ${weatherObj.main.temp}<sup> <sup>o</sup>C</sup></h1>`;
      document.getElementById("humidity").innerHTML = `<h3 class=text-warning>${weatherObj.main.humidity}%</h3>`;
      document.getElementById("wind").innerHTML = `<h3 class=text-warning>${weatherObj.wind.speed}<sub>km/h</sub></h3>`;
      document.getElementById("cloud").innerHTML = `<h3 class=text-warning>${weatherObj.clouds.all}%</h3>`;
      document.getElementById("visibility").innerHTML = `<h3 class=text-warning>${weatherObj.visibility}</h3>`;


    })


}