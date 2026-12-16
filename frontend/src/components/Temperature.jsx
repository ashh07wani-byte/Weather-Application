import React from "react";

const Temperature = ({ data, location, forecast }) => {
  if (!data || !location) return null;

  return (
    <div className="flex items-center justify-between space-x-20 p-8 gap-20">
      <div className="flex flex-col  text-white text-xl p-2">
        <h1 className="text-5xl font-bold ">{location.name}</h1>
        <p className="text-lg mb-4">
          {location.region}, {location.country}
        </p>

        <h2 className="text-6xl font-bold mb-8">{data.temp_c}°C</h2>

        <h3>
          ↑ {forecast.maxtemp_c}°C / ↓ {forecast.mintemp_c}°C
        </h3>

        <p>Feels like {data.feelslike_c}°C</p>

        <p>{location.localtime}</p>
      </div>

      <div className="flex flex-col items-center justify-center text-white text-xl">
        <img
          src={`https:${data.condition.icon}`}
          alt={data.condition.text}
          className="w-40 h-40"
        />

        <h1 className="text-2xl">{data.condition.text}</h1>
      </div>
    </div>
  );
};

export default Temperature;
