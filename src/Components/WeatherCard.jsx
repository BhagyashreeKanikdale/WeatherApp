import React from 'react'
import './WeatherCard.css'
import sunny from '../assets/sunny.svg'

const WeatherCard = ({data}) => {
  
  return (
    <div className='main'>
      <h2>
        {data?.name ? `${data.name}, ${data.sys.country}` : "Search a city"}
      </h2>
       <div className='weatherResult'>
          <img className='weatherIcon' src={sunny} alt="weather icon" />
          
          
          <h5 className='weatherTemp'>{data?.main ? `${data.main.temp}°C` : "--°C"}</h5>
       </div>
      
    </div>
  )
}

export default WeatherCard
