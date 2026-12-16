const BASE_URL = "http://localhost:3000/api";

export const getWeatherData = async (city) =>{
    try {
        const response = await fetch(
            `${BASE_URL}/weather?city=${encodeURIComponent(city)}&days=7`
        );

        const data = await response.json();
        const hourlyData = data.forecast.forecastday[0].hour;
        console.log(hourlyData);

        if(!response.ok){
            throw new Error(data.message || "Unable to fetch weather data");
        }
        
        return {data, hourlyData};
        

    } catch (error) {
        console.error("Frontend API error:", error);
        throw error;
    }
}