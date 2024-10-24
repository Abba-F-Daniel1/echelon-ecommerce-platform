import React from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Edit,
  SlidersHorizontal,
} from "lucide-react";

const productData = [
  {
    id: "302012",
    product: "Men's Trendy Casual Sneaker",
    additionalProducts: "",
    image: "./images/assets/product1.png",
    date: "1 min ago",
    customer: {
      name: "John Bushmill",
      email: "Johnb@mail.com",
    },
    total: "$121.00",
    payment: "Mastercard",
    status: "Processing",
  },
  {
    id: "302011",
    product: "Recycle Boucle Knit Cardigan",
    additionalProducts: "+1 other Product",
    image: "./images/assets/placeh.png",
    date: "1 min ago",
    customer: {
      name: "Ilham Budi A",
      email: "ilahmbudi@mail.com",
    },
    total: "$590.00",
    payment: "Visa",
    status: "Processing",
  },
  {
    id: "302002",
    product: "Men's Trendy Casual Sneaker",
    additionalProducts: "",
    image: "./images/assets/product1.png",
    date: "5 hour ago",
    customer: {
      name: "Mohammad Karim",
      email: "m_karim@mail.com",
    },
    total: "$125.00",
    payment: "Transfer",
    status: "Shipped",
  },
  {
    id: "301901",
    product: "Recycle Boucle Knit Cardigan",
    additionalProducts: "+2 other products",
    image: "./images/assets/placeh.png",
    date: "1 day ago",
    customer: {
      name: "Linda Blair",
      email: "lindablair@mail.com",
    },
    total: "$348.00",
    payment: "Paypal",
    status: "Shipped",
  },
  {
    id: "301900",
    product: "Men's Trendy Casual Sneaker",
    additionalProducts: "+3 other products",
    image: "./images/assets/product1.png",
    date: "2 day ago",
    customer: {
      name: "Josh Adam",
      email: "josh_adam@mail.com",
    },
    total: "$607.00",
    payment: "Visa",
    status: "Delivered",
  },
];

const StatusBadge = ({ status }) => {
  const getStatusStyles = (status) => {
    switch (status.toLowerCase()) {
      case "processing":
        return "bg-red-100 text-[#5C2F2F]";
      case "shipped":
        return "bg-[#E8F8FD] text-[#13B2E4]";
      case "delivered":
        return "bg-[#E7F4EE] text-[#0D894F]";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <span
      className={`px-3 py-1 text-xs font-bold capitalize ${getStatusStyles(
        status
      )}`}
    >
      {status}
    </span>
  );
};

const TableHeader = ({ children, hasSort = false }) => (
  <th className="p-4 text-left text-sm font-medium text-gray-600">
    <div className="flex items-center space-x-1">
      <span>{children}</span>
      {hasSort && <ChevronDown size={16} className="text-gray-400" />}
    </div>
  </th>
);

const RecentOrdersTable = () => {
  return (
    <div className="font-montserrat mt-6 bg-white rounded-lg shadow">
      {/* Header */}
      <div className="flex justify-between items-center p-6">
        <h2 className="text-xl font-semibold text-gray-800">Recent Orders</h2>
        <div className="flex items-center space-x-4">
          <button className="px-4 py-2 bg-gray-100 text-gray-700 flex items-center">
            <SlidersHorizontal size={16} />
            <span className="pl-2 font-medium">Filters</span>
          </button>
          <button className="px-4 py-2 bg-primary text-white font-semibold">
            See More
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-y border-gray-200">
            <tr>
              <th className="p-4">
                <input type="checkbox" className="rounded border-gray-300" />
              </th>
              <th className="p-1 text-left text-sm font-medium text-gray-600">
                Order ID
              </th>
              <TableHeader>Product</TableHeader>
              <TableHeader hasSort>Date</TableHeader>
              <TableHeader>Customer</TableHeader>
              <TableHeader hasSort>Total</TableHeader>
              <TableHeader>Payment</TableHeader>
              <TableHeader hasSort>Status</TableHeader>
              <TableHeader>Action</TableHeader>
            </tr>
          </thead>
          <tbody>
            {productData.map((order) => (
              <tr
                key={order.id}
                className="border-b border-gray-200 hover:bg-gray-50"
              >
                <td className="p-4">
                  <input type="checkbox" className="rounded border-gray-300" />
                </td>
                <td className="p-1 text-primary font-semibold">#{order.id}</td>
                <td className="p-4">
                  <div className="flex items-center space-x-4">
                    <img
                      src={order.image}
                      alt={order.product}
                      className="w-12 h-12 rounded-md"
                    />
                    <div className="flex flex-col">
                      <div className="text-gray-900 font-medium leading-snug">
                        {order.product}
                      </div>
                      {order.additionalProducts && (
                        <div className="text-gray-500 text-sm mt-1">
                          {order.additionalProducts}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                <td className="p-4 pl-8 text-gray-900 font-medium">
                  {order.date}
                </td>
                <td className="p-4">
                  <div className="text-gray-900 font-medium">
                    {order.customer.name}
                  </div>
                  <div className="text-gray-500 text-sm">
                    {order.customer.email}
                  </div>
                </td>
                <td className="p-4 text-gray-900 font-medium">{order.total}</td>
                <td className="p-4 text-gray-900 font-medium">
                  {order.payment}
                </td>
                <td className="p-4">
                  <StatusBadge status={order.status} />
                </td>
                <td className="p-4">
                  <div className="flex space-x-3">
                    <button className="text-gray-400 hover:text-gray-600">
                      <Eye size={18} />
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                      <Edit size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
        <div className="text-[14px] font-semibold text-[#6C6C6C]">
          Showing 1-10 from 100
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 border bg-[#6E364040] rounded hover:bg-gray-50">
            <ChevronLeft size={16} className="text-primary" />
          </button>
          {[1, 2, 3, 4, 5].map((page) => (
            <button
              key={page}
              className={`px-3 py-1 rounded ${
                page === 1
                  ? "bg-[#794E4E] font-bold text-white"
                  : "border bg-[#6E364040] font-semibold text-primary hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ))}
          <button className="px-3 py-1 border rounded bg-[#6E364040] hover:bg-gray-50">
            ...
          </button>
          <button className="p-2 border bg-[#6E364040] rounded hover:bg-gray-50">
            <ChevronRight size={16} className="text-primary" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecentOrdersTable;
