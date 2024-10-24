import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { name: "Jan", uv: 6550, pv: 4300, amt: 200 },
  { name: "Feb", uv: 4030, pv: 6398, amt: 400 },
  { name: "Mar", uv: 7000, pv: 4800, amt: 600 },
  { name: "Apr", uv: 5000, pv: 5908, amt: 800 },
  { name: "May", uv: 5500, pv: 6800, amt: 1000 },
  { name: "June", uv: 6800, pv: 4900, amt: 1200 },
  { name: "July", uv: 3900, pv: 5300, amt: 1400 },
  { name: "Aug", uv: 8200, pv: 7000, amt: 1800 },
  { name: "Sep", uv: 6100, pv: 8300, amt: 2100 },
  { name: "Oct", uv: 4500, pv: 4300, amt: 2500 },
  { name: "Nov", uv: 7400, pv: 6300, amt: 2700 },
  { name: "Dec", uv: 8400, pv: 7000, amt: 2900 },
];

const formatCurrency = (value) => `$${(value / 1000).toFixed(1)}k`;

const StatsChart = () => {
  return (
    <div className="font-montserrat h-auto p-6 bg-white rounded-lg shadow-lg ">
      {/* Title */}
      <div className="mb-4">
        <h3 className="font-montserrat text-[18px] font-semibold text-[#181818]">
          Statistics
        </h3>
        <p className="font-montserrat font-semibold text-sm text-[#667085]">
          Income and Sales
        </p>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 10, bottom: 10 }}
        >
          <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#82ca9d" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="name"
            className="text-sm text-[#667085]"
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatCurrency}
            domain={[200, "dataMax"]}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip formatter={(value) => `$${value}`} />
          <Legend
            verticalAlign="top"
            align="center"
            iconType="circle"
            wrapperStyle={{ top: -10 }}
          />
          <Area
            type="monotone"
            dataKey="uv"
            name="Revenue"
            stroke="#8884d8"
            fillOpacity={1}
            fill="url(#colorUv)"
          />
          <Area
            type="monotone"
            dataKey="pv"
            name="Sales"
            stroke="#82ca9d"
            fillOpacity={1}
            fill="url(#colorPv)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StatsChart;
