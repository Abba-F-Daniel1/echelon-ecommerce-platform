import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "JAN", orders: 100000 },
  { month: "FEB", orders: 120000 },
  { month: "MAR", orders: 180000 },
  { month: "APR", orders: 150000 },
  { month: "MAY", orders: 250000 },
  { month: "JUN", orders: 400000 },
  { month: "JUL", orders: 350000 },
  { month: "AUG", orders: 300000 },
  { month: "SEP", orders: 290000 },
  { month: "OCT", orders: 330000 },
  { month: "NOV", orders: 380000 },
  { month: "DEC", orders: 420000 },
];

const CustomerOrdersChart = () => {
  return (
    <div className="h-auto bg-white rounded-lg shadow-lg p-6">
      <div className="mb-4 pb-2 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-700">
          Overall Customers Orders
        </h3>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
          >
            <XAxis
              dataKey="month"
              className="text-sm text-gray-600"
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={(value) => `${value / 1000}k`}
              className="text-sm text-gray-600"
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{ borderRadius: "8px", borderColor: "#ccc" }}
              labelStyle={{ color: "#333" }}
              itemStyle={{ color: "#623F3F" }}
            />
            <Line
              type="monotone"
              dataKey="orders"
              stroke="url(#gradient)"
              strokeWidth={4}
              dot={false}
              activeDot={{ r: 8 }}
            />
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#623F3F" />
                <stop offset="100%" stopColor="#C7A3A3" />
              </linearGradient>
            </defs>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CustomerOrdersChart;
