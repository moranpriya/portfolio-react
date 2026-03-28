import { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [result, setResult] = useState("");

  const apiKey = "50e19082ac8ca9d7bb31065602702659";

  const getWeather = async () => {
    if (city.trim() === "") {
      setResult("Please enter a city name.");
      return;
    }

    setResult("Loading...");

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      const data = await response.json();

      if (data.cod !== 200) {
        setResult(data.message);
        return;
      }

      const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
      const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString();

      const rainChance = data.rain
        ? (data.rain["1h"] || 0) + " mm"
        : "No rain";

      setResult(
        <>
          <h3>{data.name}</h3>
          <p>Temperature: {data.main.temp}°C</p>
          <p>Condition: {data.weather[0].description}</p>
          <p>Humidity: {data.main.humidity}%</p>
          <p>Rain: {rainChance}</p>
          <p>Sunrise: {sunrise}</p>
          <p>Sunset: {sunset}</p>
        </>
      );
    } catch (error) {
      setResult("Error: " + error.message);
    }
  };

  return (
    <div className="container">
      <h2>Weather App</h2>

      <input
        type="text"
        placeholder="Enter city"
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Get Weather</button>

      <div>{result}</div>
    </div>
  );
}

export default Weather;