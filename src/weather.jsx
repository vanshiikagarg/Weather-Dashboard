import { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import TempChart from "./tempChart";
export default function Weather({ city }) {
   const [chartData, setChartData] = useState([]);
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

    useEffect(() => {
        if (!city) return;
        async function getWeather() {
            const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`);
            const data = await res.json();
            const weatherData = data.list.slice(0, 8).map((item) => ({
                time: format(new Date(item.dt_txt), "h:mm a"),
                temp: Math.round(item.main.temp),
                feels_like: Math.round(item.main.feels_like),
            }));

            setChartData(weatherData);
        }
        getWeather();
    }, [city]);
  
    
    return <TempChart data={chartData}/>
}
