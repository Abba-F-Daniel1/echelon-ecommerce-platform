import React from 'react'

const ExclusiveBrands = () => {
    const brands = [
        {
            logo: `${process.env.PUBLIC_URL}/images/exclusive/gucci.svg`
        },
        {
            logo: `${process.env.PUBLIC_URL}/images/exclusive/cartier.svg`
        },
        {
            logo: `${process.env.PUBLIC_URL}/images/exclusive/nike.svg`
        },
        {
            logo: `${process.env.PUBLIC_URL}/images/exclusive/loius.svg`
        },
        {
            logo: `${process.env.PUBLIC_URL}/images/exclusive/fendi.svg`
        },
        {
            logo: `${process.env.PUBLIC_URL}/images/exclusive/versace.svg`
        },
        {
            logo: `${process.env.PUBLIC_URL}/images/exclusive/zara.svg`
        },
        {
            logo: `${process.env.PUBLIC_URL}/images/exclusive/prada.svg`
        },
        {
            logo: `${process.env.PUBLIC_URL}/images/exclusive/calvin.svg`
        },
        {
            logo: `${process.env.PUBLIC_URL}/images/exclusive/adidas.svg`
        },
    ]
  return (
    <div className='w-full flex flex-col gap-9 items-center justify-center my-24'>
      <h1 className='font-thin tracking-widest sm:text-4xl text-3xl text-center max-w-full text-[#282828]'>OUR EXCLUSIVE BRANDS</h1>
      <div className='grid grid-cols-5 gap-3 sm:gap-5 md:gap-10'>
        {brands.map((brand, index) => (
            <div key={index} className='p-2 sm:p-4 md:p-5 rounded-full bg-[#ECECEC] flex items-center justify-center text-[#6E3640] shadow-md shadow-black'>
                <img src={brand.logo} alt="" className='lg:w-24 sm:w-20 w-10 lg:h-24 sm:h-20 h-10' />
            </div>
        ))}
      </div>
    </div>
  )
}

export default ExclusiveBrands;