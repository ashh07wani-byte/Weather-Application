const getWeather = async (req, res) => {
    try {
        // getting city and days from frontend
        const {city, days = 7} = req.query;

        if(!city){
            return res.status(400).json({
                message: "Please provide a city name"
            });
        }

        const API_KEY = process.env.API_KEY;

        // creating weather api url
        const url = new URL(
            "https://api.weatherapi.com/v1/forecast.json"
        );

        url.searchParams.set("key", API_KEY)
        url.searchParams.set("q", city)
        url.searchParams.set("days", days)

        const response = await fetch(url); // fetching weather data from url

        const data = await response.json();

        // handle weather api errors
        if(!response.ok){
            return res.status(response.status).json({
                message: data.error?.message || "Weather API error"
            });
        }

        res.status(200).json(data); // sending data to frontend
        
    } catch (error) {
        console.error("Weather error:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}

module.exports = {getWeather}