import React from "react";
import { SlidersHorizontal } from "lucide-react";

const ProgressBar = ({ label, percentage, color }) => (
  <div className="mb-4">
    <div className="flex justify-between items-center mb-1">
      <span className="font-montserrat text-sm font-medium text-[#282828] capitalize">
        {label}
      </span>
    </div>
    <div className="w-full bg-gray-200 h-1 rounded-full">
      <div
        className="h-1 rounded-full"
        style={{ width: `${percentage}%`, backgroundColor: color }}
      ></div>
    </div>
  </div>
);

const BestSellingStats = () => {
  return (
    <div className="h-auto p-5 bg-white rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-7">
        <div>
          <h2 className="font-montserrat text-base font-semibold text-[#282828] mb-1">
            Best Selling Products Categories
          </h2>
          <p className="font-montserrat text-xs font-semibold text-[#B9B9B9]">
            Top 5 Categories
          </p>
        </div>
        <SlidersHorizontal />
      </div>
      <div className="space-y-4">
        <ProgressBar label="Sneaker" percentage={85} color="#4361EE" />
        <ProgressBar label="Sweatshirt" percentage={82} color="#FFBDD3" />
        <ProgressBar label="Bag" percentage={97} color="#1A9945" />
        <ProgressBar label="T-Shirt" percentage={70} color="#FEA922" />
      </div>
    </div>
  );
};

export default BestSellingStats;
