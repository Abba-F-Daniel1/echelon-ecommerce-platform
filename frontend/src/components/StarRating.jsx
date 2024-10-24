import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const StarRating = ({ rating }) => {
  const fullStars = Math.floor(rating); // Number of full stars
  const halfStars = rating % 1 !== 0 ? 1 : 0; // Check if there's a half star
  const emptyStars = 5 - fullStars - halfStars; // Remaining empty stars

  return (
    <div className="flex items-center">
      {/* Full Stars */}
      {Array(fullStars)
        .fill()
        .map((_, i) => (
          <FaStar key={i} className="text-yellow-500" />
        ))}
      
      {/* Half Star */}
      {halfStars === 1 && <FaStarHalfAlt className="text-yellow-500" />}
      
      {/* Empty Stars */}
      {Array(emptyStars)
        .fill()
        .map((_, i) => (
          <FaRegStar key={i} className="text-yellow-500" />
        ))}
    </div>
  );
};

export default StarRating;