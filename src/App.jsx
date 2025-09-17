import React, { useState } from "react";
import WeatherInput from "./components/WeatherInput";
import WeatherDisplay from "./components/WeatherDisplay";
import { weatherData } from "./components/weatherData";
import styles from "./App.module.css";

function App() {
    const [selectedCity, setSelectedCity] = useState("");
    const [weather, setWeather] = useState(null);

    const handleSearch = (cityName) => {
        setSelectedCity(cityName);
        const city = cityName.trim();
        if (weatherData[city]) {
            setWeather(weatherData[city]);
        } else {
            setWeather(null);
        }
    };

    return (
        <div className={styles.app}>
            <h1>Погода по городам</h1>
            <WeatherInput onSearch={handleSearch} />
            {selectedCity && (
                <WeatherDisplay city={selectedCity} weather={weather} />
            )}
        </div>
    );
}

export default App;
