import { useState, useEffect } from 'react';
import { mockReviews } from '../data/reviews';

export const useReviews = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    // Simulating an API call
    setTimeout(() => {
      setReviews(mockReviews);
    }, 500);
  }, []);

  return reviews;
};