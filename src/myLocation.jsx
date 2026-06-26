import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Droplets, Wind } from "lucide-react";
export default function MyLocation({ myCity }) {
  const [data, setData] = useState(null);
  const [loc, setLoc] = useState(null);
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
  async function getweatherData() {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${myCity}&appid=${API_KEY}&units=metric`
      );

      const weatherData = await res.json();

      const cityData = {
        temp: Math.round(weatherData.main.temp),
        weather: weatherData.weather[0].main,
        humidity: weatherData.main.humidity,
        windSpeed: weatherData.wind.speed,
        feelsLike: weatherData.main.feels_like,
        description: weatherData.weather[0].description,
        icon: weatherData.weather[0].icon,
        tempMin: Math.round(weatherData.main.temp_min),
        tempMax: Math.round(weatherData.main.temp_max),
      };

      setData(cityData);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getweatherData();
  }, [myCity]);

  async function getLocation() {
    try {
      const res = await fetch(
        ` https://api.openweathermap.org/geo/1.0/direct?q=${myCity}&limit=1&appid=${API_KEY}`
      );

      const location = await res.json();
      const cityLocation = {
        name: location[0].name,
        state: location[0].state,
        country: location[0].country,
      }
      setLoc(cityLocation);
    } catch (err) {
      console.log(err);
    }
  }
  useEffect(() => {
    getLocation();
  }, [myCity]);
  return (
    <>
<div className="min-w-[200px] bg-black text-white p-6 shadow overflow-hidden mb-4">
<div className="flex justify-between items-center">

    {/* LEFT SIDE */}
    <div>
      {/* Location */}
      <div className="mb-4">
        <div className="flex items-baseline gap-2">
          <p className="text-2xl font-bold">{loc?.name},</p>
          <p className="text-lg text-gray-400">{loc?.state}</p>
        </div>
        <p className="text-sm text-gray-400">{loc?.country}</p>
      </div>

      {/* Temperature */}
      <div className="flex items-center gap-3">
        <p className="text-7xl font-bold">{data?.temp}°</p>

        <div>
          <p className="text-sm text-gray-400">
            Feels like {data?.feelsLike}°
          </p>

          <div className="flex gap-3 mt-1 text-sm">
            <span className="flex items-center gap-1 text-blue-500">
              <ArrowDown className="h-3 w-3" />
              {data?.tempMin}°
            </span>

            <span className="flex items-center gap-1 text-red-500">
              <ArrowUp className="h-3 w-3" />
              {data?.tempMax}°
            </span>
          </div>
        </div>
      </div>

      {/* Humidity + Wind */}
      <div className="grid grid-cols-2 gap-8 mt-6">
        <div className="flex items-center gap-2">
          <Droplets className="h-4 w-4 text-blue-500" />
          <div>
            <p className="text-sm font-medium">Humidity</p>
            <p className="text-sm">{data?.humidity}%</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Wind className="h-4 w-4 text-blue-500" />
          <div>
            <p className="text-sm font-medium">Wind Speed</p>
            <p className="text-sm">{data?.windSpeed} m/s</p>
          </div>
        </div>
      </div>
    </div>

    {/* RIGHT SIDE ICON */}
    <div className="flex flex-col items-center justify-center mr-4">
      <img
        src={`https://openweathermap.org/img/wn/${data?.icon}@4x.png`}
        alt={data?.weather}
        className="w-full h-full object-contain"
      />
      <p className="mt-3 text-sm font-medium capitalize">
        {data?.weather}
      </p>
    </div>

  </div>
</div>
    </>
  )
}
{/* 
      <div className="min-w-[200px] bg-black text-white p-4 rounded-xl shadow overflow-hidden">
        <div className="flex justify-between items-start">
  
        <div className="mb-4">
          <div className="flex items-baseline gap-2 mb-1">
            <p className="text-2xl font-bold">{loc?.name},</p>
            <p className="text-lg text-gray-400"> {loc?.state}</p>
          </div>
          <p className=" text-sm text-gray-400">{loc?.country}</p>
        </div>
       
        <div className="flex items-center gap-2">
          <p className="text-7xl font-bold">{data?.temp}°</p>
          <div className="flex flex-col">
            <p className=" text-sm font-medium text-gray-400">Feels like {data?.feelsLike}°</p>
            <div className="flex gap-2 font-medium mt-1 text-sm">
              <span className="text-blue-500 flex items-center gap-1" >
                <ArrowDown className="h-3 w-3" />
                {data?.tempMin}°
              </span>
              <span className="text-red-500 flex items-center gap-1" >
                <ArrowUp className="h-3 w-3" />
                {data?.tempMax}°
              </span>
            </div>
          </div>
        </div>
 
        <div className="grid grid-cols-2 mt-4">
          <div className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-blue-500" />
            <div className="space-y-0.5">
              <p className="text-sm font-medium">Humidity</p>
              <p className="text-sm">{data?.humidity}%</p></div>
          </div>
          <div className="flex items-center gap-2">
              <Wind className="h-4 w-4 text-blue-500" />
              <div className="space-y-0.5">
              <p className="text-sm font-medium">Wind Speed</p>
              <p className="text-sm">{data?.windSpeed}m/s</p></div>
          </div>
        </div>
       <div className="flex flex-col items-center justify-center">
        <div className="relative flex aspect-square w-full max-w-[200px] items-center justify-center ">
    <img
      src={`https://openweathermap.org/img/wn/${data?.icon}@4x.png`}
      alt={data?.weather}
      className="w-full h-full object-contain"
    />
    <div className="absolute bottom-0 text-center">
    <p className="text-sm font-medium capitalize">{data?.weather}</p>
  </div>
</div>
       
</div></div>
      </div>
 */}