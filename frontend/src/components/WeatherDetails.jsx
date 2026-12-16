
import React from 'react';

const WeatherDetails = ({ data }) => {

    if (!data) return null;

    return (
        <div className='flex items-center justify-between space-x-20 p-8'>

            <div className='flex flex-col text-white text-xl p-2'>

                <h3 className='text-3xl font-bold mb-4'>
                    💨 Wind
                </h3>

                <h3 className='text-2xl font-bold mb-4'>
                    💧 Humidity
                </h3>

                <h3 className='text-2xl font-bold'>
                    ☀️ UV Index
                </h3>

            </div>

            <div className='flex flex-col text-white text-xl mt-3'>

                <p className='text-xl font-bold mb-4'>
                    {data.wind_kph} km/h
                </p>

                <p className='text-xl font-bold mb-4'>
                    {data.humidity}%
                </p>

                <p className='text-xl font-bold mb-4'>
                    {data.uv}
                </p>

            </div>

        </div>
    );
};

export default WeatherDetails;
