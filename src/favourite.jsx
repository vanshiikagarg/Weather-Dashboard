import { X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Favourite({ city }) {
    // Load from localStorage first
    const [data, setData] = useState(() => {
        const saved = localStorage.getItem("favourites");
        return saved ? JSON.parse(saved) : [];
    });
    //To delete city 
    const deleteCity = (index) => {
        const updated = data.filter((_, i) => i !== index);

        setData(updated);

        // Save updated list
        localStorage.setItem(
            "favourites",
            JSON.stringify(updated)
        );
    };
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

    const fetchCity = async () => {
        if (!city) return;

        try {
            const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;


            const res = await fetch(url);
            const result = await res.json();

            if (result.cod !== "200") return; // cod means status code
            const cityData = {
                name: result.city.name,
                temp: result.list[0].main.temp,
                weather: result.list[0].weather[0].main,
            };

            setData((prev) => {

                // Avoid duplicate
                if (prev.find((c) => c.name === result.name)) {
                    return prev;
                }

                const updated = [...prev, cityData];

                // Save in localStorage
                localStorage.setItem(
                    "favourites",
                    JSON.stringify(updated)
                );

                return updated;
            });

        } catch (err) {
            console.log(err);
        }
    };

    // Fetch only when user searches
    useEffect(() => {
        if (city) fetchCity();
    }, [city]);
    return (
        <div>

            <h2 className="text-lg font-semibold mb-3 m-4">
                Favourites
            </h2>


            <div className="flex gap-4 overflow-x-auto pb-3 m-3">

                {data.length > 0 ? (

                    data.map((item, index) => (
                        <div
                            key={index}
                            className="min-w-[160px] bg-black p-4 rounded-xl shadow"
                        >
                            <div className="flex justify-between">
                                <h3 className="font-semibold ">
                                    {item.name}
                                </h3>
                                <button
                                    onClick={() => deleteCity(index)}
                                    className="text-red-500 font-bold text-xl cursor-pointer " >
                                    <X className="w-5 h-5 text-white-400 stroke-white" />
                                </button>
                            </div>

                            <p className="text-2xl mt-2">
                                {Math.round(item.temp)}°C
                            </p>

                            <p className="text-sm text-gray-400">
                                {item.weather}
                            </p>
                        </div>
                    ))

                ) : (
                    <p className="text-gray-400 text-2xl">
                        No favourites yet.
                    </p>
                )}

            </div>
        </div>
    );
}
