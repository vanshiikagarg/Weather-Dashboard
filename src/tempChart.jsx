import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
export default function TempChart({ data }) {

  return (
    <div className="w-full bg-black p-5 mb-4">
        <h2 className="text-lg font-semibold mb-3">
                Today's Temperature
            </h2>

            
  <div className="h-[200px]">
    <ResponsiveContainer >
        <LineChart data={data}>
          <XAxis dataKey="time"
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}°`}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="rounded-lg border bg-background p-2 shadow-sm">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex flex-col">
                        <span className="text-[0.70rem] uppercase text-muted-foreground">
                          Temperature
                        </span>
                        <span className="font-bold">
                          {payload[0].value}°
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[0.70rem] uppercase text-muted-foreground">
                          Feels Like
                        </span>
                        <span className="font-bold">
                          {payload[1].value}°
                        </span>
                      </div>
                    </div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Line
            type="monotone"
            dataKey="temp"
            stroke="#2563eb"
            strokeDasharray="5 5"
            strokeWidth={3}
            dot={false}
          />

          <Line
            type="monotone"
            dataKey="feels_like"
            stroke="#64748b"
            strokeWidth={2}
            dot={false}
            strokeDasharray="5 5"
          />
        </LineChart>
        
      </ResponsiveContainer></div></div>
  )

}
