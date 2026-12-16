
import React from 'react';

const WeeklyForecast = ({ forecast = [] }) => {
  return (
    <div className="w-full p-4 rounded-2xl bg-white/20 backdrop-blur-md">

      <h2 className="text-xl font-semibold text-white mb-4">
        Weekly Forecast
      </h2>

      <div className="flex flex-col gap-4">

        {forecast.map((item, index) => (
          <div
            key={item.date}
            className="flex items-center justify-between text-white"
          >

            {/* Date */}
            <div className="w-1/4">
              <p>
                {index === 0
                  ? 'Today'
                  : new Date(item.date).toLocaleDateString(
                      'en-US',
                      { weekday: 'short' }
                    )}
              </p>
            </div>

            {/* Weather Icon */}
            <div className="flex items-center gap-2 w-1/3">
              <img
                src={`https:${item.day.condition.icon}`}
                alt={item.day.condition.text}
                className="w-10 h-10"
              />
              <span className="text-sm">
                {item.day.condition.text}
              </span>
            </div>

            {/* Temperature */}
            <div className="flex gap-3">
              <span className="font-semibold">
                {Math.round(item.day.maxtemp_c)}°
              </span>/

              <span className="opacity-70">
                {Math.round(item.day.mintemp_c)}°
              </span>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default WeeklyForecast;
