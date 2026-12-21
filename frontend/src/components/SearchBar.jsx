
import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {

    const [city, setCity] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!city.trim()) return;

        onSearch(city.trim());

        setCity("");
    };

    return (
        <div className="w-full">

            <form
                onSubmit={handleSubmit}
                className="flex gap-3 w-full"
            >

                <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder='Enter city here'
                    className="p-3 rounded-lg w-full outline-none text-lg"
                />

                <button
                    type="submit"
                    onSubmit={handleSubmit}
                    className="bg-orange-700 text-white px-5 rounded-lg sm:text-sm p-2 "
                    disabled={!city.trim()}
                >
                    Search
                </button>

            </form>

        </div>
    );
};

export default SearchBar;
