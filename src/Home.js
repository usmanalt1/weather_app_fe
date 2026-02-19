import React, { useState, useEffect } from 'react';
import { hasFlag } from 'country-flag-icons'


const apiKey = 'd6b7eca4102748d2bc10a161f7100cc2';

const Home = () => {
    const [city, setCity] = useState("");
    const [dataFetch, setDataFetch] = useState(false);
    const [forecastDataFetch, setForecastDataFetch] = useState(false);
    const [forecastValues, setForecastValues] = useState("");
    const [dataApi, setDataApi] = useState(null);

    const cityApiCall = (userCity) => {
        return fetch(`https://api.weatherbit.io/v2.0/current?city=${userCity}&key=${apiKey}`)
            .then(res => res.json())
            .then(data => data.data[0]);
    }

    const forecastApi = (userCity) => {
        return fetch(`https://api.weatherbit.io/v2.0/forecast/daily?city=${userCity}&key=${apiKey}`)
            .then(res => res.json())
            .then(data => data.data);
    };
    

    const handleClick = () => {
        setDataFetch(true);
        setForecastValues("");
    };

    const handleForecastClick = () => {
        setForecastDataFetch(true);
    };

    const displayWeatherUpdates = (datetime, temperature, description) => {
        if (description.includes("clouds") == true ){
            var img="https://cdn2.iconfinder.com/data/icons/weather-flat-14/64/weather02-64.png" }
        else if ( description.toLowerCase().includes("clear") == true ) {
            var img="https://cdn4.iconfinder.com/data/icons/the-weather-is-nice-today/64/weather_3-64.png"
        }
        else if ( description.toLowerCase().includes("drizzle") == true || description.toLowerCase().includes("rain") == true || description.toLowerCase().includes("shower") == true) {
            var img="https://cdn4.iconfinder.com/data/icons/the-weather-is-nice-today/64/weather_16-64.png"
        }

        return (<div className="weather-info">
            <p className="weather-description">{handleDate(datetime)}</p>
            <p className="weather-temperature">{temperature}C</p>
            <img src={img}></img>
            <p className="weather-description">{description}</p>
        </div>);

    }

    const handleDate = (dateString) => {
        const weekday = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
        const dtr = dateString.toString().includes(":")
        if (dtr){
            const newDateString = dateString.toString().split(":")[0];
            const date = new Date(newDateString);
            return weekday[date.getDay()];
        }
        else {
            const date = new Date(dateString);
            return weekday[date.getDay()];
        }

    }

    const displayForecast = (weeklyForecast) => {
        const fiveDays = weeklyForecast.slice(1, 6);
        return (fiveDays.map(weather => (
                <div className="forecast-preview" key={weather.datatime}>
                    {displayWeatherUpdates(weather.datetime, weather.temp, weather.weather.description)}
                </div>
            )))};

    useEffect(() => {
        if (city !== "") {
            cityApiCall(city)
                .then(data => {
                    setDataApi(data);
                    setDataFetch(false);
                })
                .catch(error => {
                    console.error("Error fetching the weather data:", error);
                    setDataFetch(false);
                });
        }
    }, [dataFetch]);

    useEffect(() => {
        if (city !== "") {
            forecastApi(city)
                .then(data => {
                    setForecastValues(data);
                    setForecastDataFetch(false)
                })
                .catch(error => {
                    console.error("Error fetching the weather data:", error);
                    setForecastDataFetch(false)
                });
        }
    }, [forecastDataFetch]);

    return (
        <div className="home">
            <div className="container">
                <input
                    className="search-bar"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required>
                </input>
                <button className="search-button" onClick={handleClick}>Search</button>
                {dataApi && displayWeatherUpdates(dataApi.datetime, dataApi.temp, dataApi.weather.description)}
                {dataApi && <button className="search-button" onClick={handleForecastClick}>Get Forecast</button>}
                {forecastValues && <div>{displayForecast(forecastValues)}</div>}

            </div>
        </div>
    );
}

export default Home;