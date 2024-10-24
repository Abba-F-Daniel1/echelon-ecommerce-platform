import React from "react";
import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";

const data = [
  { name: "Progress", value: 75.55, fill: "#6E3640" }, // Progress value only
];

const SalesProgressChart = () => {
  const progressValue = 75.55; // Your current progress percentage

  return (
    <div className="h-auto p-6 bg-white rounded-lg shadow-lg border border-gray-200">
      {/* Title */}
      <div className="">
        <h3 className="font-montserrat text-[18px] font-semibold text-[#333843]">
          Sales Progress
        </h3>
        <p className="font-montserrat font-semibold text-[14px] text-[#667085]">
          This Quarter
        </p>
      </div>

      {/* Radial Progress Bar */}
      <div className="relative flex justify-center items-center">
        <RadialBarChart
          width={360}
          height={300}
          innerRadius="86%"
          outerRadius="100%"
          startAngle={180} // Set starting point
          endAngle={0} // Set ending point to create the half-circle
          data={data}
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            dataKey="value"
            clockWise
            cornerRadius={10} // Smooth corner
            background={{
              fill: "#e5e7eb",
            }} /* Background arc for remaining part */
          />
        </RadialBarChart>

        {/* Centered Text Inside the Radial Bar */}
        <div className="absolute text-center">
          <p className="font-montserrat text-[24px] font-semibold text-[#333843]">
            {progressValue}%
          </p>
          <p className="font-montserrat font-semibold text-[12px] text-[#0D894F] bg-[#E7F4EE] rounded-full px-1 py-1">
            +10%
          </p>
        </div>
      </div>

      {/* Progress Info */}
      <div className="text-center mt-[-100px]">
        <p className="font-montserrat text-center text-semibold text-[14px] text-[#667085]">
          You succeeded in earning <span className="font-bold">$240</span>{" "}
          today, higher than yesterday.
        </p>
      </div>

      {/* Stats */}
      <div className="font-montserrat text-[12px] mt-6 font-bold flex justify-around items-center">
        <div className="font-montserrat font-bold text-center text-[#4D4D4D">
          <p className="text-[12px] text-gray-500">Target</p>
          <p className="text-[20px] font-semibold text-[#282828]">
            $20k <span className="text-[#F36960]">↓</span>
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-500">Revenue</p>
          <p className="text-[20px] font-semibold text-[#282828]">
            $16k <span className=" text-[#3DA172]">↑</span>
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-500">Today</p>
          <p className="text-[20px] font-semibold text-[#282828]">
            $1.5k <span className="text-[#3DA172]">↑</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SalesProgressChart;
