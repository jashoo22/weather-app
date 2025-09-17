import React, { useState, useEffect } from "react";
import styles from "./WeatherInput.module.css";

const WeatherInput = ({ onSearch }) => {
    const [input, setInput] = useState("");

    // Debounce
    useEffect(() => {
        const timer = setTimeout(() => {
            if (input.trim()) {
                onSearch(input.trim());
            }
        }, 500); // 500мс пауза

        return () => clearTimeout(timer);
    }, [input, onSearch]);

    return (
        <div className={styles.inputWrapper}>
            <input
                type="text"
                value={input}
                placeholder="Введите город (напр. London)"
                onChange={(e) => setInput(e.target.value)}
                className={styles.input}
            />
        </div>
    );
};

export default WeatherInput;
