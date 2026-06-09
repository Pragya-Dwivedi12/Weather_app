

import React, { useEffect, useRef, useState } from "react";
import Search from "../assets/Search.png";
import Clear from "../assets/Clear.jpg";
import Cloud from "../assets/Cloud.avif";
import Drizzle from "../assets/Drizzle.jpg";
import Rain from "../assets/Rain.jpg";
import Snow from "../assets/Snow.png";
import Wind from "../assets/Wind.png";
import Humidity from "../assets/Humidity.jpg";

export default function Weather() {
    const inputRef = useRef();
    const [weatherData, setWeatherData] = useState(null);

 
    const icons = {
        "01d": Clear,
        "01n": Clear,
        "02d": Cloud,
        "02n": Cloud,
        "03d": Cloud,
        "03n": Cloud,
        "04d": Drizzle,
        "04n": Drizzle,
        "09d": Rain,
        "09n": Rain,
        "10d": Rain,
        "10n": Rain,
        "13d": Snow,
        "13n": Snow,
        "50d": Drizzle,
        "50n": Drizzle,
    };

   
    const search = async (city) => {
        if (!city) {
            alert("Enter City Name");
            return;
        }

        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=3e2afd555f736a99a79589533c87b06f`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("City not found");
            }

            const data = await response.json();

            const icon = icons[data.weather[0].icon] || Clear;

            setWeatherData({
                humidity: data.main.humidity,
                windSpeed: Math.round(data.wind.speed* 3.6),
                temperature: Math.round(data.main.temp),
                location: data.name,
                icon: icon,
            });

        } catch (error) {
            console.error("Error fetching weather data:", error);
            setWeatherData(null);
        }
    };

    
    useEffect(() => {
        search("London");
    }, []);

    return (
        <div className="Weather">
            <div className="Search-bar">
                <input ref={inputRef} type="text" placeholder="Search city" />
                <img
                    src={Search}
                    alt="search"
                    onClick={() => search(inputRef.current.value)}
                />
            </div>

            {weatherData && (
                <>
                    <img
                        src={weatherData.icon}
                        alt="weather icon"
                        className="Weather-icon"
                        width="100"
                    />

                    <p className="Temperature">{weatherData.temperature}°C</p>
                    <p className="Location">{weatherData.location}</p>

                    <div className="Weather-data">
                        <div className="col">
                            <img src={Humidity} alt="humidity" width="50" />
                            <div>
                                <p>{weatherData.humidity}%</p>
                                <span>Humidity</span>
                            </div>
                        </div>

                        <div className="col">
                            <img src={Wind} alt="wind" width="50" />
                            <div>
                                <p>{weatherData.windSpeed} km/h</p>
                                <span>Wind Speed</span>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
