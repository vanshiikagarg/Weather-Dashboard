import { useState } from "react";
import Favourite from "./favourite";
import MyLocation from "./myLocation";
import Weather from "./weather";
import WeatherDetail from "./weatherDetails";
import WeatherForecast from "./weatherForecast";
import { Moon, Search, Sun } from "lucide-react";
import { CloudSunRain } from "lucide-react";
export default function App() {
  const [myCity, setMyCity] = useState('Jind');
  const [input, setInput] = useState("");
  const [city, setCity] = useState("");
  const [isDark, setDark] = useState(true);

  


  const handleSearch = () => {
    if (input.trim() === "") return;
    setCity(input);
    setInput("");
  };

  return (
    <div
      className={`min-h-screen ${isDark ? "bg-[#111111] text-white" : "bg-white text-white"
        }`}
    >
      {/* Header */}
      <div className="flex flex-row justify-between items-center bg-[#080808] text-white p-4">
        <div className="flex items-center gap-2">
          <CloudSunRain className="w-8 h-8 text-orange-400 strokeWidth={10}" />
        <h1 className="text-2xl font-bold">  Climate</h1></div>
<div className="flex gap-4 items-center">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            placeholder="Search city..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") handleSearch();
            }}
            className="w-60 text-center bg-zinc-900 text-white rounded p-2"
          />

          <button
            className="bg-zinc-900 p-2 rounded hover:bg-gray-500 transition"
            onClick={handleSearch}
          >
            <Search className=" text-gray-400" />
          </button>
        </div>

        <button
          className={`w-8 h-8 transition-transform duration-1000 ease-in
              ${isDark ? "rotate-0" : "rotate-180"}`}
          onClick={() => setDark(!isDark)}
        >{isDark ? (
          <Sun className="w-8 h-8 cursor-pointer text-yellow-400" />
        ) : (
          <Moon className="w-8 h-8 cursor-pointer" />
        )}
        </button>
        </div>
      </div>

      {/* Favorites */}
      <Favourite city={city} />

      <div className="p-4">
  <h2 className="text-2xl font-bold mb-4">
    My Location
  </h2>

  <div className="flex gap-4 items-stretch">
    <div className="w-[38%]">
      <MyLocation myCity={myCity} />
    </div>

    <div className="w-[60%]">
      <Weather city={city || "Delhi"} />
    </div>
  </div>
</div>
<div className="p-8">
<h2 className="text-2xl font-bold p-4">
    Weather Details
  </h2>
<div className="flex gap-8 items-stretch">
<div className="w-[45%]">
<WeatherDetail myCity={myCity}/></div>
<div className="w-[50%]">
<WeatherForecast myCity={myCity} />
</div>
</div>
</div>
      </div>
      );
}