import React from 'react'
import { Link } from 'react-router-dom'

const Seller = () => {
  return (
    <div className='bg-primary text-white'>
        <div className="py-20 text-center">
            <h2 className="text-xl md:text-3xl tracking-widest text-white font-medium">BECOME A SELLER</h2>
            <p className="mt-6 md:max-w-3xl mx-auto text-lg">
            Are you a Fashion Designer, Boutique Owner, or Creative Brand with a passion for style? Take your business to the next level by becoming a seller on our platform! Reach fashion lovers from around the world and showcase your unique collection in a vibrant community of trendsetters.
            </p>
            <p className="mt-8">Join us today and turn your fashion passion into a thriving business!</p>
            <Link to="/signup">
            <button className="mt-8 bg-white text-primary font-semibold px-16 py-2 hover:bg-gray-100 transition duration-300">
            BECOME A SELLER
            </button>
            </Link>
         </div>
  </div>
  )
}

export default Seller