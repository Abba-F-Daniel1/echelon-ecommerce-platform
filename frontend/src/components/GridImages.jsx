import React from 'react'

const GridImages = () => {
  return (
    <div className="flex flex-col md:flex-row w-full">
      {/* Left Image */}
      <div className="flex-1">
        <img src="/images/gridImages/2.svg" alt="Left" className="h-full w-full object-cover" />
      </div>

      {/* Right Images */}
      <div className="flex flex-col flex-1 w-full">
        <img src="/images/gridImages/1.svg" alt="Top" className="flex-1 w-full object-cover" />
        <img src="/images/gridImages/3.svg" alt="Bottom" className="flex-1 w-full object-cover" />
      </div>
    </div>    
  )
}

export default GridImages