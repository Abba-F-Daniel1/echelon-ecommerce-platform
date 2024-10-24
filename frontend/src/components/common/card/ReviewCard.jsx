import React from 'react'
import { FaCheckCircle, FaEllipsisH,  } from 'react-icons/fa'
import StarRating from '../../StarRating'

const ReviewCard = ({ review }) => {
  return (
    <div className="bg-white border rounded-lg px-7 py-6 relative overflow-hidden font-body">     
      <div className='flex justify-between'>
      <StarRating rating={review.rating} />
      <FaEllipsisH className="text-lg text-black/40" />
      </div>
      <div className='flex items-center space-x-2 mt-2'>
      <h3 className=" text-[#000000] text-lg font-bold">
        {review.name}                   
      </h3>
      <p>
      <FaCheckCircle className="text-green-500 text-lg" />   
      </p>
      </div>
      <div className="mt-2 text-black/90">
        <p className="">
          {review.comment}
        </p>
        <p className="mt-4">
          Posted on {review.date}
        </p>        
      </div>
    </div>
  )
}

export default ReviewCard