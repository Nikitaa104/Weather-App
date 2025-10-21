
import { useState } from "react";
import SearchComponent from "./SearchComponent";
import './SearchComponent.css';
import InfoBox from './InfoBox';

function WeatherApp(){
    const [weatherInfo , setWeatherInfo] = useState({
        city: "Bhopal",
        description:"haze",
        feelsLike: 28.65,
        humidity: 39,
        temp: 29.13,
        tempMin: 29.13,
        tempMax: 29.13,
    });
    let updateInfo = (result) => {
        setWeatherInfo(result)
    };

        return(
        <div>
            <h1>Weather App</h1>
            <SearchComponent updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}

export default WeatherApp;