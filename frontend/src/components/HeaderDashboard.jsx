import React from 'react'

const HeaderDashboard = () => {
  return (
    <div>
      <header className="sticky top-0 z-10 flex  items-center gap-12 mb-6 ">
          <div className="flex items-center">
            <img
              src="./images/assets/profile1.png"
              alt="Profile"
              className="w-12 h-12 rounded-full mr-4"
            />
            <div>
              <h3 className="text-xl text-[#B9B9B9] font-semibold">Hi, John Doe!</h3>
              <p className="font-body font-semibold text-2xl">Welcome Back!</p>
            </div>
          </div>

          {/* Search Bar with Image Icon */}
          <div className="relative bg-white shadow-[#CACACA] shadow-md w-2/3">
            <input
              type="text"
              placeholder="Search"
              className="py-3 border-transparent w-full pl-10 text-sm"
            />
            <img
              src="./images/assets/search.png"
              alt="Search Icon"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4"
            />
          </div>
        </header>
        </div>
  )
}

export default HeaderDashboard