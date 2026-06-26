import { useEffect, useState } from "react";
import { format } from "date-fns";
import { ArrowDown, ArrowUp, Droplets, Wind } from "lucide-react";

export default function WeatherForecast({ myCity }) {
    const [weather, setWeather] = useState(null);
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

    async function getWeatherForecast() {
        try {
            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/forecast?q=${myCity}&appid=${API_KEY}&units=metric`
            );

            const weatherForecast = await res.json();
            setWeather(weatherForecast);
        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        getWeatherForecast();
    }, [myCity]);

    const dailyForecast =
        weather?.list?.filter((item) =>
            item.dt_txt.includes("12:00:00")
        ) || [];

    return (
        <div className="bg-black rounded-2xl p-6">
            <h1>5-days Forecast</h1>

            {dailyForecast.map((day) => (
                <div key={day.dt} className="border border-gray-700 p-4 rounded-xl m-4 flex gap-2 justify-between items-center">
                    <div>
                        <p className="font-semibold">{format(new Date(day.dt * 1000), "EEE, MMMM d")}</p>
                        <p className="text-gray-400">{day.weather[0].main}</p>
                    </div>
                    <div className="flex gap-4">
                        <p className="flex items-center gap-1 text-blue-500"><ArrowDown className="h-3 w-3" />{Math.round(day.main.temp_min)}°C</p>
                        <p className="flex items-center gap-1 text-red-500"> <ArrowUp className="h-3 w-3" />{Math.round(day.main.temp_max)}°C</p></div>
                    <div className="flex gap-4">

                        <p className="flex items-center gap-1">
                            <Droplets className="h-4 w-4 text-blue-500" />
                            {day.main.humidity}%</p>

                        <p className="flex items-center gap-1">
                            <Wind className="h-4 w-4 text-blue-500" />
                            {day.wind.speed} m/s</p>
                    </div>
                </div>

            ))}
        </div>
    );
}