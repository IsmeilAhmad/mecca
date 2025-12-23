"use client";
import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer } from "recharts";
const allData = {
  "1H": [
    { name: "0", value: 100 },
    { name: "10", value: 70 },
    { name: "20", value: 75 },
    { name: "30", value: 70 },
    { name: "40", value: 65 },
    { name: "50", value: 100 },
    { name: "60", value: 110 },
    { name: "70", value: 95 },
    { name: "80", value: 50 },
    { name: "90", value: 40 },
    { name: "100", value: 80 },
  ],
  "1D": [
    { name: "Mon", value: 40 },
    { name: "Tue", value: 70 },
    { name: "Wed", value: 50 },
    { name: "Thu", value: 90 },
  ],
  "1W": [
    { name: "W1", value: 20 },
    { name: "W2", value: 60 },
    { name: "W3", value: 100 },
    { name: "W4", value: 40 },
  ],
  "1M": [
    { name: "Week1", value: 60 },
    { name: "Week2", value: 80 },
    { name: "Week3", value: 30 },
    { name: "Week4", value: 100 },
  ],
  "1Y": [
    { name: "Q1", value: 100 },
    { name: "Q2", value: 60 },
    { name: "Q3", value: 80 },
    { name: "Q4", value: 40 },
  ],
};
export default function ChartWithFilter() {
  const [range, setRange] = useState<keyof typeof allData>("1H");

  return (
    <div className="w-full container mx-auto">
      {/* Time Range Buttons */}


      {/* Chart */}
      <div className="w-full h-[294px] -mb-5">
        <ResponsiveContainer>
          <AreaChart data={allData[range]}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1BF6A0" stopOpacity={0.2} />
                <stop offset="80%" stopColor="#2D486C" stopOpacity={0.2} />
              </linearGradient>
              {/* Gradient for stroke (line) */}
              <linearGradient id="strokeGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#1DF3A4" />
                <stop offset="100%" stopColor="#9548FD" />
              </linearGradient>
            </defs>
            <XAxis dataKey="name" hide />
            <YAxis hide />
            
            <Area
              type="monotone"
              dataKey="value"
              stroke="url(#strokeGradient)"
              strokeWidth={1}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-blue1/[0.40] relative z-50 rounded-[20px] p-1 gap-4 grid grid-cols-5 max-w-[199px] w-full mx-auto">
        {Object.keys(allData).map((key) => (
          <button
            key={key}
            onClick={() => setRange(key as keyof typeof allData)}
            className={`flex items-center cursor-pointer justify-center text-gray1 font-normal text-[8px] leading-2.5 h-[18px] transition ${range === key
              ? "bg-transparent text-white"
              : "text-gray1 hover:gray1"
              }`}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
}