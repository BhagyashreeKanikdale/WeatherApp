import React from 'react'
import { useState, useEffect } from 'react'
import Weathercard from '../assets/Weathercard.jpg'
import search from '../assets/search.jpg'
import './WeatherSearch.css'

const WeatherSearch = ({setWeatherData, setError, setLoading}) => {
  const [city, setCity] = useState("");

  const API_KEY = "43ab27ad9ce2d05e9c07f7986b4dba2b"

  const fetchWeather = async () => {
  console.log("City entered:", city);

  if (!city.trim()) {
    setError("Please enter a city name");
    return;
  }

  setLoading(true);
  setError("");
  setWeatherData(null);

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
  console.log("API URL:", url);

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    console.log("Weather data:", data);
    setWeatherData(data);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};


  // useEffect(() => {
  //   if(city) {
  //     fetchWeather(city);
  //   }
  // }, [city]);

  return (
    <div className='header'>
      <img src={Weathercard} alt="" className='header-img'/>

       <div className='overlay'> 
        <h1>Weather App</h1>
      
      <div className='input'>
           <img src={search} alt="search" className='searchglass'/>
           <input type="text" placeholder=' Enter City Name, Country ' value={city} onChange={(e) => setCity(e.target.value)}/>
     </div><br />

     <div>
      <button onClick={fetchWeather}>Search</button>
     </div>
    </div>
    </div>
  )
}

export default WeatherSearch
