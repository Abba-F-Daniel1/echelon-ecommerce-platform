import React from 'react'

const Seller = () => {
  return (
    <header className="flex xl:flex-row flex-col xl:gap-20 gap-5">
        <div className="flex items-center gap-3">
            <img src="./images/assets/profile1.png" alt="Profile" className="w-12 h-12 rounded-full" />
            <div>
                <h3 className="text-gray-500 font-serif text-md">Hi, John Doe!</h3>
                <p className="font-bold text-xl">Welcome Back!</p>
            </div>
        </div>

        {/* Search Bar with Image Icon */}
        <div className="relative w-2/4">
        <input
            type="text"
            placeholder="Search"
            className="p-3 bg-white w-full pl-3 font-body shadow-lg text-sm outline-none"
        />
        <img 
            src="./images/assets/search.png"
            alt="Search Icon"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 cursor-pointer" 
        />
        </div>
    </header>
  )
}

export default Seller
