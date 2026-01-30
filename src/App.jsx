import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import WeatherCard from './Components/WeatherCard'
import WeatherSearch from './Components/WeatherSearch'
import ErrorMessage from './Components/ErrorMessage'

function App() {
  
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  

  return (
    <>
      <div className='app'>

        <WeatherSearch setWeatherData={setWeatherData} setError={setError} setLoading={setLoading}/>

        {/* {Conditional Rendering} */ }
        {loading && <p>Loading Weather...</p>}
        {error && <ErrorMessage message={error}/>}
         <WeatherCard data={weatherData}/>
        
        
      </div>
    </>
  )
}

export default App
