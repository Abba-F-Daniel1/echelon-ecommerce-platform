import React from 'react'
import Brands from '../components/Brands'

const BrandsCollection = () => {
    const logos = [
        {logo: "/images/brands/versace.svg"},
        {logo: "/images/brands/zara.svg"},
        {logo: "/images/brands/Gucci1.svg"},
        {logo: "/images/brands/LV.svg"},
        {logo: "/images/brands/prada.svg"},       
        {logo: "/images/brands/CK.svg"},        
    ]
    const brands = [
        {            
            link: "/gucci",
            name: "gucci"

        },
        {
            link: "/louis",
            name: "louis vuitton"
        },
        {
            link: "/nike",
            name: "nike"
        },
        {            
            link: "/versace",
            name: "versace"
        },
        {
            link: "/zara",
            name: "zara"
        },
        
        {
            link: "/calvin-klein",
            name: "calvin klein"
        },
    ]
  return (
    <div className='overflow-hidden'>
        <div className='pt-16'>
        <div className='bg-primary'>
            <div className='container mx-auto overflow-hidden flex space-x-20 mb-8 py-4 animate-marquee'>
                {logos.map((brandlogo, index) => (
                    <div key={index} className='flex space-x-4'>
                        <img src={brandlogo.logo} alt='brand' className="text-white w-auto h-12" />
                    </div>
                ))}                
            </div>
        </div>
        <div className='mx-14'>
            <Brands brands={brands} />        
            </div>
        </div>
    </div>
  )
}

export default BrandsCollection