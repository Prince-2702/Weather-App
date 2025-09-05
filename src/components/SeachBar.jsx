import React, { useState } from 'react'

const SeachBar = ({fetchWeather}) => {

    const [city, setCity] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if(city.trim()){
            fetchWeather(city);
            setCity("");
        }
    }

    return (
        <form className='flex' onSubmit={handleSubmit}>
            <input type="text" placeholder='Enter city name' value={city} onChange={(e) => setCity(e.target.value)} className='flex-1 p-2 border border-gray-300 rounded-l-lg outline-none  border-r-0' />
            <button type='submit' className='bg-blue-500 border cursor-pointer text-white px-4 py-2  p-2 rounded-r-lg hover:bg-blue-600 border-l-0'>Search</button>
        </form>
    )
}

export default SeachBar