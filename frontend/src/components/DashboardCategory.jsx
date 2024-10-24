import { Link } from "react-router-dom";
import Seller from "./common/seller/Seller";
import { FaAngleRight } from "react-icons/fa";


// Single array for Category details including images
const CategoryNames = [
  {
    name: "Tshirts",
    model: "Clothing Women",
    image: "./images/assets/product1.png",
  },
  {
    name: "Sweatshirt",
    model: "Clothing Men",
    image: "./images/assets/placeh.png",
  },
];

const CategoryTableRow = ({ index }) => {
  // Use modulo operator to alternate between Categories
  const Category = CategoryNames[index % CategoryNames.length];

  return (
    <tr key={index}>
      <td className="pl-2">
        <input type="checkbox" />
      </td>
      <td className="py-4 flex items-center w-96">
        <img
          src={Category.image}
          alt={Category.name}
          className="w-12 h-12 mr-4"
        />
        <div>
          <p>{Category.name}</p>
          <span className="text-gray-500">{Category.model}</span>
        </div>
      </td>
      <td className="p-4">{Math.floor(Math.random() * 500)}</td>
      <td className="p-4">${(Math.random() * 1000).toFixed(2)}</td>
      <td className="p-4">{new Date().toLocaleDateString()}</td>
      <td className="p-4 flex space-x-2">
        <button
          aria-label="View Category"
          className="text-gray-600 hover:text-black"
        >
          <img src="./images/assets/view.png" alt="View" className="w-4 h-4" />
        </button>
        <button
          aria-label="Edit Category"
          className="text-gray-600 hover:text-black"
        >
          <img src="./images/assets/edit.png" alt="Edit" className="w-4 h-4" />
        </button>
        <button
          aria-label="Delete Category"
          className="text-gray-600 hover:text-black"
        >
          <img
            src="./images/assets/delete.png"
            alt="Delete"
            className="w-4 h-4"
          />
        </button>
      </td>
    </tr>
  );
};

const DashboardCategory = () => {
  
  return (
    <div className="pl-56 flex-1 font-body">
      {/* Main Content */}
        <div className="">
          <Seller />

          {/* Category Title and Breadcrumb */}
          <div className="flex justify-between items-center mt-8 mb-4">
            <div className="">
              <h2 className="font-semibold text-2xl text-[#333843] pb-2">
                Category
              </h2>
              <div className="flex items-center gap-3 font-medium text-sm">
                Dashboard
                <FaAngleRight className="text-[#A3A9B6]" />
                <div className="text-primary cursor-pointer">Category</div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Export Button */}
              <button className="flex items-center bg-[#D8BDBC] text-[#5C2F2F] text-sm font-semibold px-4 py-2">
                <img
                  src="./images/assets/export.png"
                  alt="Export"
                  className="w-5 h-5 mr-2"
                />
                Export
              </button>

              {/* Add Category Button */}
              <Link
                className="flex items-center bg-[#5C2F2F] text-white px-4 py-2 text-sm font-semibold"               
                to={'/Dashboard?tab=addcategory'}
              >
                <img
                  src="./images/assets/addb.png"
                  alt="Add Category"
                  className="w-5 h-5 mr-2"
                />
                Add Category
              </Link>
            </div>
          </div>

          <div className="flex justify-between space-x-4 my-4 p-2">
            {/* Search Category */}
            <div className="relative w-64">
              <input
                type="text"
                placeholder="Search Category..."
                className="p-2 bg-white w-full pl-8 font-serif border text-sm border-gray-300 "
              />
              <img
                src="./images/assets/search.png"
                alt="Search Icon"
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 cursor-pointer"
              />
            </div>

            {/* Filters Button */}
            <button className="flex items-center border border-gray-300 text-[#3B4556] px-4 py-2 rounded-md">
              <img
                src="./images/assets/filter.png"
                alt="Filters"
                className="w-5 h-5 mr-2"
              />
              Filters
            </button>
          </div>

          {/* Category Table */}
          <div className="overflow-x-auto flex-1 mb-4">
            <table className="min-w-full bg-white border border-gray-300">
              <thead>
                <tr className="bg-gray-200">
                  <th className="">
                    <input type="checkbox" />
                  </th>
                  <th className="py-4 text-left">
                    <div className="flex justify-between items-center">
                      <span>Category</span>
                      <img
                        src="./images/assets/dropdown.png"
                        alt="Dropdown"
                        className="w-4 h-4 ml-1 cursor-pointer"
                      />
                    </div>
                  </th>
                  <th className="p-4 text-left">
                    <div className="flex justify-between items-center">
                      <span>Stock</span>
                      <img
                        src="./images/assets/dropdown.png"
                        alt="Dropdown"
                        className="w-4 h-4 ml-1 cursor-pointer"
                      />
                    </div>
                  </th>
                  <th className="p-4 text-left">
                    <div className="flex justify-between items-center">
                      <span>Sales</span>
                      <img
                        src="./images/assets/dropdown.png"
                        alt="Dropdown"
                        className="w-4 h-4 ml-1 cursor-pointer"
                      />
                    </div>
                  </th>
                  <th className="p-4 text-left">
                    <div className="flex justify-between items-center">
                      <span>Added</span>
                      <img
                        src="./images/assets/dropdown.png"
                        alt="Dropdown"
                        className="w-4 h-4 ml-1 cursor-pointer"
                      />
                    </div>
                  </th>
                  <th className="p-4 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {Array.from({ length: 10 }, (_, index) => (
                  <CategoryTableRow index={index} key={index} />
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="flex justify-between items-center mt-4">
              <p>Showing 1-10 from 100</p>
              <div className="flex space-x-1">
                <button
                  className="p-2 bg-gray-200 rounded"
                  aria-label="Previous Page"
                >
                  &lt;
                </button>
                <button
                  className="p-2 bg-[#5C2F2F] text-white rounded"
                  aria-label="Page 1"
                >
                  1
                </button>
                <button className="p-2 bg-gray-200 rounded" aria-label="Page 2">
                  2
                </button>
                <button className="p-2 bg-gray-200 rounded" aria-label="Page 3">
                  3
                </button>
                <button className="p-2 bg-gray-200 rounded" aria-label="Page 4">
                  4
                </button>
                <button className="p-2 bg-gray-200 rounded" aria-label="Page 5">
                  5
                </button>
                <button
                  className="p-2 bg-gray-200 rounded"
                  aria-label="Next Page"
                >
                  &gt;
                </button>
              </div>
            </div>
          </div>
        </div>
     
    </div>
  );
};

export default DashboardCategory;
