import React, { useState } from "react";
import { Link } from "react-router-dom";
import Seller from "./common/seller/Seller";
import { ArrowUpIcon } from "lucide-react";
import StatsChart from "./charts/StatsChart";
import SalesProgressChart from "./charts/SalesProgressChart";
import BestSellingStats from "./charts/BestSellingStats";
import CustomerOrdersChart from "./charts/CustomerOrdersChart";
import BestSellingProductsTable from "./dashboard-table/BestSellingProductTable";
import RecentOrdersTable from "./dashboard-table/RecentOrdersTable";

const cardData = [
  {
    title: "Total Income",
    amount: "$247.250",
    growth: "+25%",
    icon: (
      <img
        src="/images/icon/dash-cash.svg"
        alt="Total Income icon"
        width={50}
        height={50}
      />
    ),
  },
  {
    title: "Total Sales",
    amount: "$24,725",
    growth: "+15%",
    icon: (
      <img
        src="/images/icon/dash-cart.svg"
        alt="Total Sales icon"
        width={50}
        height={50}
      />
    ),
  },
  {
    title: "Valued Clients Total",
    amount: "$143,820",
    growth: "+5%",
    icon: (
      <img
        src="/images/icon/dash-client.svg"
        alt="Valued Clients Total icon"
        width={50}
        height={50}
      />
    ),
  },
];

const smallCardData = [
  { title: "Product Views", value: "12K" },
  { title: "Wishlist", value: "550" },
  { title: "New Orders", value: "5K" },
  { title: "Cart", value: "200" },
];

const DashboardCollection = () => {
  const [selectedDate, setSelectedDate] = useState(null);

  const dateOptions = ["Today", "Yesterday", "Week", "Month", "Year"];

  return (
    <div className="flex-1 ml-56 ">
      {/* Main Content */}
      <div className="flex flex-col p-6 max-w-[1600px] mx-auto">
        <Seller />

        <div className="flex justify-between items-center mt-8">
          {/* Date Selection Div */}
          <div className="w-[362px] p-2 bg-white border border-[#E0E2E7] flex justify-between">
            {dateOptions.map((date) => (
              <button
                key={date}
                onClick={() => setSelectedDate(date)}
                className={`px-3 py-1 ${
                  selectedDate === date
                    ? "bg-[#6E364040] text-primary font-bold"
                    : "text-[#667085]"
                } font-[Montserrat] text-sm capitalize`}
              >
                {date}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            {/* Select Dates Button */}
            <button className="flex items-center border border-gray-300 text-[#3B4556] px-4 py-2">
              <img
                src="./images/assets/date.png"
                alt="Select Dates"
                className="w-5 h-5 mr-2"
              />
              Select Dates
            </button>

            {/* Add Product Button */}
            <Link
              className="flex items-center bg-[#5C2F2F] text-white px-4 py-2"
              to={"/Dashboard?tab=addproduct"}
            >
              <img
                src="./images/assets/addb.png"
                alt="Add Product"
                className="w-5 h-5 mr-2"
              />
              Add Product
            </Link>
          </div>
        </div>
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {cardData.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-[0px_1.5px_2px_0px_#0000001A] p-6 mb-2"
            >
              <h3 className="text-[#6C6C6C] font-montserrat text-lg font-medium leading-[21.94px] mb-8">
                {card.title}
              </h3>
              <p className="font-montserrat text-[28px] font-bold leading-[34.13px] text-[#282828] mb-6">
                {card.amount}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center bg-[#E7F4EE] rounded-xl px-2 py-1">
                  <ArrowUpIcon className="w-4 h-4 text-[#0D894F] mr-1" />
                  <span className="font-montserrat text-xs font-medium leading-[14.63px] text-[#0D894F]">
                    {card.growth}
                  </span>
                </div>
                <div className="text-2xl">{card.icon}</div>
              </div>
            </div>
          ))}

          {/* Small Cards */}
          <div className="grid grid-cols-2 gap-4">
            {smallCardData.map((smallCard, index) => (
              <div
                key={index}
                className="bg-white shadow-[0px_1.5px_2px_0px_#0000001A] p-4 flex flex-col items-center justify-center"
              >
                <h4 className="font-montserrat text-xs font-semibold leading-[14.63px] text-[#B9B9B9] text-center capitalize mb-2">
                  {smallCard.title}
                </h4>
                <p className="font-montserrat text-2xl font-semibold leading-[29.26px] text-[#282828]">
                  {smallCard.value}
                </p>
              </div>
            ))}
          </div>
        </div>
        {/* Sales Progress */}
        <div className="grid grid-cols-12 gap-6 mt-6">
          <div className="col-span-4">
            <div>
              <SalesProgressChart />
            </div>
          </div>
          <div className="col-span-8">
            <div>
              <StatsChart />
            </div>
          </div>
        </div>

        {/* Best Selling Products */}
        <div className="grid grid-cols-3 gap-6 mt-6">
          <div className="col-span-2">
            <BestSellingProductsTable />
          </div>

          <div className="col-span-1 space-y-6">
            <CustomerOrdersChart />
            <BestSellingStats />
          </div>
        </div>
        {/* Recent Orders */}
        <RecentOrdersTable />
      </div>
    </div>
  );
};

export default DashboardCollection;
