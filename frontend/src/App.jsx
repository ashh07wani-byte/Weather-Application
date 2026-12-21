import React from 'react'
import Temperature from './components/Temperature'
import WeatherDetails from './components/WeatherDetails'
import SearchBar from './components/SearchBar'
import { useState } from 'react'
import { getWeatherData } from './api/weatherAPI'
import { useEffect } from 'react'
import HourlyForcast from './components/HourlyForcast'
import WeeklyForecast from './components/WeeklyForecast'

const App = () => {

    const [city, setCity] = useState("Dehradun");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [hourlyData, setHourlyData] = useState([])

    const handleSearch = async (cityName) => {

      if(!cityName || !cityName.trim()) return;

      try {
        setLoading(true);
        setError("");

        setWeather(null);

        const {data} = await getWeatherData(cityName.trim());
        

        setWeather(data);
        setCity(data.location.name);
        
        const allHours = data.forecast.forecastday.flatMap(
        (day) => day.hour
        );

        const currentTime = new Date();

        const next24Hours = allHours
        .filter((hour) => new Date(hour.time.replace(" ", "T")) >= currentTime)
        .slice(0,24);

        setHourlyData(next24Hours);

      } catch (err) {
        setError(err.message);
        setWeather(null)

      }finally{
        setLoading(false);
      }
    }

    // Fetch default city when app loads
    useEffect(() => {
        handleSearch("Dehradun");
    }, []);

    


    //bg-[url("https://plus.unsplash.com/premium_photo-1733317236155-b0e1a2930f37?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D")]


  return (
    <div className='min-h-screen bg-[url("https://images.pexels.com/photos/216690/pexels-photo-216690.jpeg")] bg-cover bg-center bg-fixed overflow-x-hidden'>
      <div className='min-h-screen flex items-center justify-center flex-col gap-10'>
          <div className='flex h-2/4 lg:w-2/5 md:w-[70%]  bg-transparent backdrop-blur-3xl rounded-2xl p-3 mt-10'>
          <SearchBar onSearch={handleSearch} />
          </div>

        {loading && (
          <p className='text-white text-xl'>Loading weather</p>
        )}


        {error && (
          <p className='text-red-500 bg-white p-3 rounded-lg'>{error}</p>
        )}

        {weather && !loading && (
        <div className='flex items-center justify-center flex-col lg:col-span-2 gap-5 sm:w-[80%] md:w-[75%] overflow-y-auto '>
            <div className="lg:w-3/5 md:w-full h-2.5/4 backdrop-blur-3xl rounded-xl">
              <Temperature
              data={weather.current}
              location={weather.location}
              forecast={weather.forecast.forecastday[0].day}
              />
          
            </div>
        
          <div className="lg:w-[60%] w-full h-2.5/4 bg-transparent backdrop-blur-3xl rounded-xl ">
          <HourlyForcast
          hourlyData={hourlyData}
          />
          </div>
        
        </div>
        )}

        <div className='lg:w-[60%]  md:w-[75%] h-auto bg-transparent backdrop-blur-3xl rounded-xl flex items-center justify-center m-5'>
        
          <WeeklyForecast
        forecast={weather?.forecast?.forecastday || []}
        
        />
       
      </div>
        
      </div>

      
      
    </div>
  )
}

export default App
