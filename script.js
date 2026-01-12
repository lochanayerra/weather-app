const button = document.getElementById("btn");

button.addEventListener("click", getWeather);
cityInput.addEventListener("keyup", function (e) {
  if (e.key === "Enter") {
    getWeather();
  }
});

function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (city === "") {
    alert("Please enter city name");
    return;
  }

  const apiKey = "36acfdbcd24953de0247ecd3c30d7429";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      document.getElementById("city").innerText = `City: ${data.name}`;
      document.getElementById(
        "temp"
      ).innerText = `Temperature: ${data.main.temp} °C`;
      document.getElementById(
        "condition"
      ).innerText = `Condition: ${data.weather[0].description}`;
      document.getElementById(
        "humidity"
      ).innerText = `Humidity: ${data.main.humidity}%`;
    })
    .catch((error) => {
      alert("City not found");
    });
}
