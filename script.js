
async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const apiKey = "66a8ec906e934937510c7c5e70de9024"; // Replace with your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  if (!city) {
    document.getElementById(
      "weatherResult"
    ).innerHTML = `<p style="color: yellow;">⚠️ Please enter a city name.</p>`;
    return;
  }

  try {
    const response = await fetch(url);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Something went wrong");
    }

    const data = await response.json();

    const weatherHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>🌡️ Temperature: ${data.main.temp} °C</p>
      <p>☁️ Condition: ${data.weather[0].description}</p>
      <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
    `;

    document.getElementById("weatherResult").innerHTML = weatherHTML;
  } catch (error) {
    document.getElementById(
      "weatherResult"
    ).innerHTML = `<p style="color: red;">❌ ${error.message}</p>`;
    console.error("Error fetching weather:", error);
  }
}
