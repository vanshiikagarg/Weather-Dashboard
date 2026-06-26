import { useState,useEffect } from "react";
import { format } from "date-fns";
import { Compass, Gauge, Sunrise, Sunset } from "lucide-react";
export default function WeatherDetail({myCity}){
  const formatTime = (timestamp) => {
    return format(new Date(timestamp * 1000), "h:mm a");
  };
const getWindDirection=(degree)=>{
  const directions=["N","NE","E","SE","S","SW","W","NW"];
  const index=
  Math.round(((degree%= 360)<0? degree + 360 :degree)/45)%8;
  return directions[index];

}
    const [details,setDetails]=useState(null);
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
     async function getweatherDetails() {
        try {
          const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${myCity}&appid=${API_KEY}&units=metric`
          );
    
          const weatherData = await res.json();
    
          const details = {
            sunrise: weatherData.sys.sunrise,
            sunset: weatherData.sys.sunset,
            windDirection: `${getWindDirection(weatherData.wind.deg)} (${weatherData.wind.deg}°)`,
            pressure: weatherData.main.pressure,
          };
    
          setDetails(details);
        } catch (err) {
          console.log(err);
        }
      }
    
      useEffect(() => {
        getweatherDetails();
      }, [myCity]);
return(
    <>
    
  
  <div className="bg-black rounded-2xl p-6">
        <div className="grid grid-cols-2 gap-6">
  <div className="border border-gray-700 rounded-xl p-4 flex items-center gap-4">
    <Sunrise className="h-5 w-5 text-orange-500"/>
    <div>
    <p>Sunrise</p>
    <p>{details?.sunrise ? formatTime(details.sunrise) : "--"}</p>
</div>
  </div>

  <div className="border border-gray-700 rounded-xl p-4 flex items-center gap-4">
    <Sunset className="h-5 w-5 text-blue-500"/>
    <div>
    <p>Sunset</p>
    <p>{details?.sunset ? formatTime(details.sunset) : "--"}</p>
    </div>
  </div>

  <div className="border border-gray-700 rounded-xl p-4 flex items-center gap-4">
    <Compass className="h-5 w-5 text-green-500"/>
    <div>
    <p>Wind Direction</p>
    <p>{details?.windDirection}</p>
    </div>
  </div>

  <div className="border border-gray-700 rounded-xl p-4 flex items-center gap-4">
    <Gauge className="h-5 w-5 text-purple-500"/>
    <div>
    <p>Pressure</p>
    <p>{details?.pressure}</p>
    </div></div>
  </div>
  </div>

    </>
)
}