import React from 'react'

const Newsletter = () => {
  return (
    <>
    <div className="relative flex items-center justify-center h-96 w-full bg-cover bg-center" style={{ backgroundImage: 'url("/images/gridImages/newsletter.svg")' }}>
      <div className="relative z-10 text-white text-center p-4">
        <h2 className="text-lg md:text-xl font-bold mb-4">SUBSCRIBE TO OUR NEWSLETTER</h2>
        <div className="flex flex-col md:flex-row justify-center mt-8 text-sm">
        <input
            type="email"
            className="pl-2 pr-28 py-2 bg-transparent text-white font-bold border border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
            placeholder="Enter your Email"
          />
          <button className="bg-white text-primary font-bold px-4 py-2 hover:bg-[#a55a5a] transition duration-300">
            Subscribe
          </button>
        </div>
      </div>
    </div>    
    </>
  )
}

export default Newsletter