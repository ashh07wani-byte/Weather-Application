
import React from "react";

function HourlyForecast({ hourlyData = [] }) {

  const upcomingHours = hourlyData;

  return (
    <div className="w-full rounded-2xl bg-white/20 backdrop-blur-lg p-5 scrollbar-none">

      <h2 className="text-white text-xl font-semibold mb-6">
        Hourly Forecast
      </h2>

      {/* Horizontal hourly forecast */}
      <div className="grid grid-flow-col auto-cols-[minmax(65px,1fr)] gap-4 overflow-x-auto">

        {upcomingHours.map((hour, index) => {

          const time = new Date(hour.time.replace(" ", "T"));

          return (
            <div
              key={index}
              className="flex flex-col items-center justify-center gap-3"
            >

              {/* Time */}
              <p className="text-white/80 text-sm whitespace-nowrap">
                {time.toLocaleTimeString("en-US", {
                  hour: "numeric",
                  hour12: true
                })}
              </p>

              {/* Weather icon */}
              <img
                src={`https:${hour.condition.icon}`}
                alt={hour.condition.text}
                className="w-12 h-12 object-contain"
              />

              {/* Temperature */}
              <p className="text-white text-lg font-semibold">
                {Math.round(hour.temp_c)}°C
              </p>

            </div>
          );
        })}

      </div>

      {upcomingHours.length === 0 && (
        <p className="text-white/70 text-sm">
          No upcoming hourly forecast available.
        </p>
      )}

    </div>
  );
}

export default HourlyForecast;
