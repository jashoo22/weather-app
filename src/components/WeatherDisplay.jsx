import React from "react";
import styles from "./WeatherDisplay.module.css";

const WeatherDisplay = ({ city, weather }) => {
    if (!weather) {
        return (
            <div className={styles.error}>
                Город "{city}" не найден. Попробуйте снова.
            </div>
        );
    }

    return (
        <div className={styles.card}>
            <h2>{city}</h2>
            <div className={styles.icon}>{weather.icon}</div>
            <p>Температура: {weather.temp}°C</p>
            <p>Описание: {weather.description}</p>
        </div>
    );
};

export default WeatherDisplay;
