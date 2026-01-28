import fetch from "node-fetch";

const city = process.argv[2];

if (!city) {
  console.log("❌ Please provide a city name");
  process.exit(1);
}

const API_KEY = "488979dad708851704e0ae19f8fd74bc";

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

async function getWeather() {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      const errorData = await response.json();
      console.log("❌ API Error Response:", errorData);
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();

    const temperature = data.main.temp;
    const description = data.weather[0].description;

    console.log(`🌤 Weather in ${city}: ${temperature}°C, ${description}`);
  } catch (error) {
    console.log("❌ Error fetching weather:", error.message);
  }
}

getWeather();
