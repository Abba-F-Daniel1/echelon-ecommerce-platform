
import { Link } from "react-router-dom";
import Seller from "./common/seller/Seller";
import { FaAngleRight, FaImage, FaTimes } from "react-icons/fa";
import { AiOutlineSave } from "react-icons/ai";

const AddCategory = () => {
  

  return (    
      <div className="pl-56 flex-1 font-body">
          <Seller />

          <div className="flex flex-col gap-5 mt-8">
            <div className="flex justify-between items-end">
              <div className="flex flex-col">
                <div className="font-semibold text-2xl text-[#333843] pb-2">
                  Add Category
                </div>
                <div className="flex items-center gap-3 font-medium text-sm">
                  Dashboard
                  <FaAngleRight className="text-[#A3A9B6]" />
                  <div className="cursor-pointer">
                    <Link to="/category"> Category </Link>{" "}
                  </div>
                  <FaAngleRight className="text-[#A3A9B6]" />
                  <div className="text-primary cursor-pointer">
                    Add Category
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  className="px-3 py-2 text-sm font-semibold text-[#858D9D] border border-[#858D9D] flex gap-1 items-center justify-center cursor-pointer rounded-sm"
                >
                  <FaTimes />
                  Cancel
                </button>
                <Link to={'/Dashboard?tab=category'}>
                <button
                  type="button"
                  className="px-3 py-2 text-sm font-semibold bg-[#6E3640] border border-[#6E3640] flex gap-1 items-center justify-center cursor-pointer text-white"
                  
                ><AiOutlineSave />
                  Save Category
                </button>
                </Link>    
                  
              </div>
            </div>
            <div className="w-full h-full flex flex-col gap-10">
              {/* General Information */}
              <div className="flex gap-6">
                <div className="w-[70%] h-full flex flex-col gap-2 bg-white px-4 py-8 rounded shadow-sm">
                  <div className="font-semibold text-lg">
                    General information
                  </div>
                  <div className="w-36 flex flex-col space-y-8 my-2">
                    <select
                      id="gender-select"
                      className="p-2 text-xs font-semibold border border-gray-300 shadow-black shadow-md"
                    >
                      <option value="">Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1 my-2">
                    <label htmlFor="category" className="text-sm font-medium">
                      Category Name
                    </label>
                    <input
                      type="text"
                      id="category"
                      placeholder="Type category name here..."
                      className="p-2 text-gray-500 text-sm border border-gray-300 bg-[#F9F9FC]"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="sub-category"
                      className="text-sm font-medium"
                    >
                      Sub-category Name
                    </label>
                    <input
                      type="text"
                      id="sub-category"
                      placeholder="Type sub-category name here..."
                      className="p-2 text-gray-500 text-sm border border-gray-300 bg-[#F9F9FC]"
                    />
                  </div>
                  <div className="flex flex-col gap-1 my-2">
                    <label
                      htmlFor="description"
                      className="text-sm font-medium"
                    >
                      Description
                    </label>
                    <textarea
                      type="text"
                      id="description"
                      placeholder="Type category description here..."
                      className="p-2 h-40 border text-sm text-gray-500 border-gray-300 bg-[#F9F9FC]"
                    />
                  </div>
                </div>
                <div className="bg-white rounded-sm w-[30%] h-fit p-4 flex flex-col gap-2 mt-4">
                  <div className="font-medium text-lg pb-8">Photo</div>
                  <div className="flex flex-col items-center border-2 border-opacity-30 border-dashed border-[#E0E2E7] bg-[#F9F9FC] py-8">
                    <FaImage className="p-2 bg-[#6E3640] rounded-full text-sm text-white w-10 h-10 my-2" />
                    <p className="mb-2 text-gray-500 text-sm">
                      Drag or drop image here
                    </p>
                    <button className="text-white bg-primary py-2 px-3 mb-8 text-sm font-semibold">
                      Add Image
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>    
  )
}

export default AddCategory