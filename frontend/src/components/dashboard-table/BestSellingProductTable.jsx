import React from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";

const productData = [
  {
    name: "Nike Shoe",
    pid: "302012",
    image: "./images/assets/nike.jpeg",
    sales: 401,
    amount: 84611,
    price: 121.0,
    status: "Low Stock",
  },
  {
    name: "Men's Shirt",
    pid: "302010",
    image: "./images/assets/men-t-shirt.jpeg",
    sales: 301,
    amount: 177000,
    price: 590.0,
    status: "Published",
  },
  {
    name: "Women's Sneaker",
    pid: "302011",
    image: "./images/assets/women-sneaker.jpeg",
    sales: 300,
    amount: 37500,
    price: 125.0,
    status: "Low Stock",
  },
  {
    name: "Men's Sneaker",
    pid: "302018",
    image: "./images/assets/product1.png",
    sales: 298,
    amount: 103704,
    price: 348.0,
    status: "Published",
  },
  {
    name: "Adidas Shoe",
    pid: "302014",
    image: "./images/assets/adidas-shoe.jpeg",
    sales: 256,
    amount: 150000,
    price: 607.0,
    status: "Published",
  },
];

const ProductImage = ({ product }) => (
  <img
    src={product.image}
    alt={product.name}
    className="w-10 h-10 rounded-md object-cover"
  />
);

const StatusBadge = ({ status }) => {
  const bgColor = status === "Published" ? "bg-green-100" : "bg-red-100";
  const textColor = status === "Published" ? "text-green-800" : "text-red-800";
  return (
    <span className={`px-2 py-1 text-xs font-semibold ${bgColor} ${textColor}`}>
      {status}
    </span>
  );
};

const TableHeader = ({ children }) => (
  <th className="px-4 py-2 text-left text-sm font-semibold text-[#333843]">
    <div className="flex items-center">
      {children}
      <ChevronDown size={16} className="ml-1" />
    </div>
  </th>
);

const TableRow = ({ product }) => (
  <tr className="border-b border-gray-200 hover:bg-gray-50">
    <td className="px-4 py-4">
      <div className="flex items-center">
        <ProductImage product={product} />
        <div className="ml-4">
          <div className="font-medium text-[#282828]">{product.name}</div>
          <div className="text-sm text-gray-500">PID: {product.pid}</div>
        </div>
      </div>
    </td>
    <td className="px-4 py-4 text-sm text-[#282828] font-medium">
      {product.sales}
    </td>
    <td className="px-4 py-4 text-sm text-[#282828] font-medium">
      ${product.amount.toLocaleString()}
    </td>
    <td className="px-4 py-4 text-sm text-[#282828] font-medium">
      ${product.price.toFixed(2)}
    </td>
    <td className="px-4 py-4">
      <StatusBadge status={product.status} />
    </td>
  </tr>
);

const Pagination = ({ currentPage, totalPages, onPageChange }) => (
  <div className="flex items-center justify-between mt-4 font-medium">
    <span className="text-sm text-[#282828]">Showing 1-5 from 15</span>
    <div className="flex space-x-2">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-2 py-1 bg-[#6E364040]  disabled:opacity-50"
      >
        <ChevronLeft size={16} className="text-primary" />
      </button>
      {[1, 2, 3].map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-1 ${
            currentPage === page
              ? "bg-primary text-white font-semibold"
              : "text-primary bg-[#6E364040]"
          }`}
        >
          {page}
        </button>
      ))}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-2 py-1  bg-[#6E364040] disabled:opacity-50"
      >
        <ChevronRight size={16} className="text-primary" />
      </button>
    </div>
  </div>
);

const BestSellingProductsTable = () => {
  return (
    <div className="font-montserrat bg-white shadow rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Best Selling Product
        </h2>
        <button className="px-4 py-2 bg-white border border-[#E0E2E7] font-medium text-[#667085] rounded-md flex items-center">
          <SlidersHorizontal size={16} className="ml-2" />
          <span className="pl-2">Filters</span>
        </button>
      </div>
      <table className="min-w-full">
        <thead>
          <tr>
            <TableHeader>Product</TableHeader>
            <TableHeader>Sales</TableHeader>
            <TableHeader>Amount</TableHeader>
            <TableHeader>Price</TableHeader>
            <th className="px-4 py-2 text-left text-sm font-semibold text-[#333843]">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {productData.map((product) => (
            <TableRow key={product.pid} product={product} />
          ))}
        </tbody>
      </table>
      <Pagination currentPage={1} totalPages={3} onPageChange={() => {}} />
    </div>
  );
};

export default BestSellingProductsTable;
